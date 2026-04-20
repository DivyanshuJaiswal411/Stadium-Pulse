const Fastify = require('fastify');
const mercurius = require('mercurius');
const axios = require('axios');
require('dotenv').config();

const app = Fastify({ logger: true });

// Register CORS
app.register(require('@fastify/cors'), { 
    origin: '*',
    methods: ['GET', 'POST']
});

const AI_ENGINE_URL = process.env.AI_ENGINE_URL || 'http://localhost:8000';

const schema = `
  type ZoneDensity {
    zone_id: String
    density_level: Float
    status: String
  }

  type PredictionResult {
    zone_id: String
    predicted_wait_time_minutes: Int
    confidence_score: Float
  }

  type RouteResult {
    route: [String]
    estimated_time_mins: Int
    reason: String
  }

  type Incentive {
    stand_id: String
    current_density: Float
    flash_discount_percent: Int
    message: String
  }

  type Query {
    health: String
    crowdDensity: [ZoneDensity]
    predictQueue(zone_id: String!, current_occupancy: Int!): PredictionResult
    getOptimalRoute(start_zone: String!, end_zone: String!): RouteResult
    getDynamicIncentives: [Incentive]
  }
`;

const resolvers = {
  Query: {
    health: () => 'API Gateway is running OK',
    crowdDensity: async () => {
      try {
        const { data } = await axios.get(`${AI_ENGINE_URL}/crowd_density`);
        return data.data;
      } catch (err) {
        app.log.error('Error fetching crowd density:', err.message);
        return [];
      }
    },
    predictQueue: async (_, { zone_id, current_occupancy }) => {
      try {
        const { data } = await axios.post(`${AI_ENGINE_URL}/predict_queue`, {
          zone_id,
          current_occupancy
        });
        return data;
      } catch (err) {
        app.log.error('Error predicting queue:', err.message);
        return null;
      }
    },
    getOptimalRoute: async (_, { start_zone, end_zone }) => {
        try {
            const { data } = await axios.post(`${AI_ENGINE_URL}/optimal_route`, {
              start_zone,
              end_zone
            });
            return data;
        } catch (err) {
            app.log.error('Error getting optimal route:', err.message);
            return null;
        }
    },
    getDynamicIncentives: async () => {
        try {
            const { data } = await axios.get(`${AI_ENGINE_URL}/dynamic_incentives`);
            return data.incentives;
        } catch (err) {
            app.log.error('Error getting dynamic incentives:', err.message);
            return [];
        }
    }
  }
};

app.register(mercurius, {
  schema,
  resolvers,
  graphiql: true // Enable GraphiQL UI for testing
});

const start = async () => {
  try {
    const port = process.env.PORT || 4000;
    await app.listen({ port, host: '0.0.0.0' });
    app.log.info(`Server running at http://localhost:${port}/graphql`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
