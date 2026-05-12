from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import ml_services

app = FastAPI(title="FarmBrainAI API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CropInput(BaseModel):
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

class YieldInput(BaseModel):
    crop: str
    area: float
    rainfall: float
    temperature: float
    fertilizer: float

class FertilizerInput(BaseModel):
    N: float
    P: float
    K: float
    crop: str

class WeatherInput(BaseModel):
    city: str



@app.post("/api/predict/crop")
def predict_crop(data: CropInput):
    result = ml_services.recommend_crop(
        data.N, data.P, data.K, data.temperature, 
        data.humidity, data.ph, data.rainfall
    )
    return result

@app.post("/api/predict/yield")
def predict_yield(data: YieldInput):
    result = ml_services.predict_yield(
        data.crop, data.area, data.rainfall, 
        data.temperature, data.fertilizer
    )
    return result

@app.post("/api/predict/disease")
async def predict_disease(file: UploadFile = File(...)):
    # In a real scenario, we would read the image file here
    # contents = await file.read()
    result = ml_services.detect_disease(file.filename)
    return result

@app.post("/api/predict/fertilizer")
def predict_fertilizer(data: FertilizerInput):
    result = ml_services.recommend_fertilizer(
        data.N, data.P, data.K, data.crop
    )
    return result

@app.get("/api/weather")
def get_weather(city: str):
    result = ml_services.get_weather(city)
    return result

app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
