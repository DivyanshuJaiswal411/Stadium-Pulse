const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const Redis = require('ioredis');
const cors = require('cors');

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
// We need two clients, one for subscribing and one for generic commands (like stream consuming)
const redisClient = new Redis(REDIS_URL);

app.get('/health', (req, res) => {
    res.send({ status: 'Notification/Stream service OK' });
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

async function processStreams() {
    console.log('Listening for crowd_alerts on Redis Stream...');
    let lastId = '$'; // Start listening for new messages

    while (true) {
        try {
            // XREAD BLOCK 5000 STREAMS crowd_alerts $
            // We use block to wait for new messages
            const results = await redisClient.xread('BLOCK', 5000, 'STREAMS', 'crowd_alerts', lastId);
            
            if (results) {
                const streamName = results[0][0];
                const messages = results[0][1];

                for (let i = 0; i < messages.length; i++) {
                    const messageId = messages[i][0];
                    const args = messages[i][1];
                    
                    // Parse args [ 'zone_id', 'gate_A', 'density', '0.92' ]
                    const alertData = {};
                    for (let j = 0; j < args.length; j += 2) {
                        alertData[args[j]] = args[j+1];
                    }
                    
                    console.log('Broadcasting ALERTS:', alertData);
                    io.emit('crowd_alert', alertData);
                    
                    lastId = messageId;
                }
            }
        } catch (error) {
            console.error('Error processing stream:', error);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
  // Start processing streams in background
  processStreams();
});
