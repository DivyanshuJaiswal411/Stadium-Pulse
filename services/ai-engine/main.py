from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import random
import os
import redis
import json

app = FastAPI(title="StadiumPulse AI Engine", description="SOTA Mock ML Intelligence for Stadiums")

REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
redis_client = redis.Redis.from_url(REDIS_URL)

class PredictQueueRequest(BaseModel):
    zone_id: str
    current_occupancy: int

class RouteRequest(BaseModel):
    start_zone: str
    end_zone: str

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ai-engine"}

@app.post("/predict_queue")
def predict_queue(req: PredictQueueRequest):
    \"\"\"
    Mock LSTM Queue Estimator
    Returns estimated queue time in minutes based on current occupancy and historical weights.
    \"\"\"
    # Simulate a non-linear scaling of queue times based on occupancy
    base_time = max(0, int(req.current_occupancy * 0.05 + random.uniform(-2, 5)))
    predicted_wait_time = base_time if req.current_occupancy > 50 else max(1, base_time // 2)
    
    return {
        "zone_id": req.zone_id,
        "predicted_wait_time_minutes": predicted_wait_time,
        "confidence_score": round(random.uniform(0.78, 0.96), 2)
    }

@app.get("/crowd_density")
def check_crowd_density():
    \"\"\"
    Mock Temporal CNN Crowd Predictor
    Returns heatmap coordinates and density levels for key stadium zones.
    \"\"\"
    zones = ["gate_A", "gate_B", "concourse_1", "food_court_main", "bathroom_east", "merch_store_1"]
    densities = []
    
    for zone in zones:
        density = random.uniform(0.1, 1.0)
        densities.append({
            "zone_id": zone,
            "density_level": round(density, 2),
            "status": "CRITICAL" if density > 0.85 else "WARNING" if density > 0.6 else "NORMAL"
        })
        
        # Publish to stream if critical
        if density > 0.85:
            try:
                redis_client.xadd("crowd_alerts", {"zone_id": zone, "density": str(density)})
            except redis.exceptions.ConnectionError:
                pass # Ignore if redis is down

    return {"timestamp": "now", "data": densities}

@app.post("/optimal_route")
def get_optimal_route(req: RouteRequest):
    \"\"\"
    Mock RL Agent for routing
    Calculates path avoiding highly congested zones.
    \"\"\"
    # Assuming simple ring topology
    all_zones = ["gate_A", "concourse_1", "food_court_main", "bathroom_east", "concourse_2", "gate_B"]
    
    # Just generating a fake series of steps
    if req.start_zone not in all_zones or req.end_zone not in all_zones:
         return {"route": [req.start_zone, req.end_zone], "estimated_time_mins": 5}
         
    return {
        "route": [req.start_zone, "concourse_1", "bathroom_east" , req.end_zone],
        "estimated_time_mins": random.randint(3, 12),
        "reason": "Avoided gate_B due to heavy congestion."
    }

@app.get("/dynamic_incentives")
def get_dynamic_incentives():
    \"\"\"
    Dynamic Pricing & Incentive Engine
    Generates flash discounts for under-utilized zones to pull crowd away from congested areas.
    \"\"\"
    stands = ["Food Court North", "Merch Stand East", "Bar 33", "VIP Lounge Beta"]
    incentives = []
    
    for stand in stands:
        # Simulate check against crowd density - lower density = higher discount
        density = random.uniform(0.1, 0.9)
        if density < 0.4:
            discount = random.choice([15, 20, 25, 30])
        elif density < 0.7:
            discount = random.choice([5, 10])
        else:
            discount = 0
            
        if discount > 0:
            incentives.append({
                "stand_id": stand,
                "current_density": round(density, 2),
                "flash_discount_percent": discount,
                "message": f"Flash Sale! {discount}% off at {stand} for the next 15 minutes."
            })
            
    return {"timestamp": "now", "incentives": incentives}

