import pickle
import numpy as np
import random

# Load Models (handling the case where they might not be generated yet)
try:
    with open('models/crop_model.pkl', 'rb') as f:
        crop_model = pickle.load(f)
except:
    crop_model = None

try:
    with open('models/yield_model.pkl', 'rb') as f:
        yield_data = pickle.load(f)
        yield_model = yield_data['model']
        crop_encoder = yield_data['encoder']
except:
    yield_model = None
    crop_encoder = None

def recommend_crop(N, P, K, temperature, humidity, ph, rainfall):
    if not crop_model:
        return {"error": "Model not loaded. Please train models first."}
    
    input_data = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
    prediction = crop_model.predict(input_data)[0]
    
    # Simulate a confidence score
    confidence = round(random.uniform(75.0, 98.0), 2)
    
    return {
        "recommended_crop": prediction,
        "confidence": confidence
    }

def predict_yield(crop, area, rainfall, temperature, fertilizer):
    if not yield_model or not crop_encoder:
        return {"error": "Model not loaded. Please train models first."}
    
    try:
        # Transform crop string to encoded int
        # In a real app we need to handle unseen crops, here we'll just try-except
        if crop not in crop_encoder.classes_:
            # Fallback random index
            crop_idx = 0
        else:
            crop_idx = crop_encoder.transform([crop])[0]
            
        input_data = np.array([[crop_idx, area, rainfall, temperature, fertilizer]])
        prediction = yield_model.predict(input_data)[0]
        
        return {
            "expected_yield_tons": round(prediction, 2),
            "yield_per_hectare": round(prediction / area, 2)
        }
    except Exception as e:
        return {"error": str(e)}

def detect_disease(filename):
    # Mock Disease Detection
    diseases = [
        {"name": "Early Blight", "prevention": "Apply copper-based fungicides. Ensure proper spacing between plants."},
        {"name": "Late Blight", "prevention": "Remove infected leaves. Apply chlorothalonil fungicide."},
        {"name": "Leaf Spot", "prevention": "Avoid overhead watering. Apply neem oil."},
        {"name": "Healthy", "prevention": "Continue regular maintenance. No action needed."}
    ]
    
    result = random.choice(diseases)
    confidence = round(random.uniform(85.0, 99.5), 2)
    
    return {
        "disease": result["name"],
        "prevention": result["prevention"],
        "confidence": confidence if result["name"] != "Healthy" else 100.0,
        "filename": filename
    }

def recommend_fertilizer(N, P, K, crop):
    # Simple rule-based logic
    if N < 40:
        recommendation = "Urea (High Nitrogen)"
        quantity = "50 kg/hectare"
    elif P < 40:
        recommendation = "Diammonium Phosphate (DAP)"
        quantity = "40 kg/hectare"
    elif K < 30:
        recommendation = "Muriate of Potash (MOP)"
        quantity = "30 kg/hectare"
    else:
        recommendation = "Balanced NPK (10:26:26)"
        quantity = "25 kg/hectare"
        
    return {
        "fertilizer": recommendation,
        "quantity": quantity
    }

def get_weather(city):
    # Mock Weather API response
    # In a real app, this would use requests.get("https://api.openweathermap.org/...")
    temp = round(random.uniform(15, 35), 1)
    humidity = random.randint(40, 90)
    rainfall_prob = random.randint(0, 100)
    
    conditions = ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"]
    condition = random.choice(conditions)
    if rainfall_prob > 70:
        condition = "Rainy"
        
    return {
        "city": city,
        "temperature": temp,
        "humidity": humidity,
        "rainfall_probability": rainfall_prob,
        "condition": condition
    }
