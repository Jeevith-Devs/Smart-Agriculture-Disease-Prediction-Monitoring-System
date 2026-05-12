import os
import pickle
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.preprocessing import LabelEncoder

# Ensure models directory exists
os.makedirs('models', exist_ok=True)

print("Training Crop Recommendation Model...")
# Synthetic Data for Crop Recommendation
# Features: N, P, K, temperature, humidity, ph, rainfall
np.random.seed(42)
n_samples = 1000

# Let's mock 5 crops
crops = ['Rice', 'Wheat', 'Corn', 'Soybean', 'Tomato']
data = []
for i in range(n_samples):
    crop = np.random.choice(crops)
    if crop == 'Rice':
        data.append([np.random.normal(80, 10), np.random.normal(50, 10), np.random.normal(40, 5), np.random.normal(25, 3), np.random.normal(80, 5), np.random.normal(6.5, 0.5), np.random.normal(200, 20), crop])
    elif crop == 'Wheat':
        data.append([np.random.normal(60, 10), np.random.normal(40, 10), np.random.normal(30, 5), np.random.normal(20, 3), np.random.normal(60, 5), np.random.normal(6.5, 0.5), np.random.normal(100, 20), crop])
    elif crop == 'Corn':
        data.append([np.random.normal(70, 10), np.random.normal(45, 10), np.random.normal(35, 5), np.random.normal(22, 3), np.random.normal(65, 5), np.random.normal(6.5, 0.5), np.random.normal(120, 20), crop])
    elif crop == 'Soybean':
        data.append([np.random.normal(50, 10), np.random.normal(60, 10), np.random.normal(40, 5), np.random.normal(25, 3), np.random.normal(70, 5), np.random.normal(6.5, 0.5), np.random.normal(150, 20), crop])
    elif crop == 'Tomato':
        data.append([np.random.normal(40, 10), np.random.normal(70, 10), np.random.normal(50, 5), np.random.normal(22, 3), np.random.normal(75, 5), np.random.normal(6.5, 0.5), np.random.normal(100, 20), crop])

df_crop = pd.DataFrame(data, columns=['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall', 'label'])
X_crop = df_crop.drop('label', axis=1)
y_crop = df_crop['label']

crop_model = RandomForestClassifier(n_estimators=50, random_state=42)
crop_model.fit(X_crop, y_crop)

with open('models/crop_model.pkl', 'wb') as f:
    pickle.dump(crop_model, f)
print("Crop Recommendation Model saved.")

print("Training Yield Prediction Model...")
# Synthetic Data for Yield Prediction
# Features: Crop_Encoded, Area, Rainfall, Temperature, Fertilizer
# Target: Yield (tons)
yield_data = []
for i in range(n_samples):
    crop_idx = np.random.randint(0, len(crops))
    area = np.random.uniform(1, 10) # 1 to 10 hectares
    rainfall = np.random.uniform(50, 300)
    temp = np.random.uniform(15, 35)
    fert = np.random.uniform(50, 200) # kg
    
    # Simple formula to calculate yield based on features + noise
    base_yield = area * 5 # 5 tons per hectare base
    expected_yield = base_yield + (rainfall * 0.01) + (temp * 0.05) + (fert * 0.02) + np.random.normal(0, 1)
    
    yield_data.append([crop_idx, area, rainfall, temp, fert, expected_yield])

df_yield = pd.DataFrame(yield_data, columns=['Crop_Encoded', 'Area', 'Rainfall', 'Temperature', 'Fertilizer', 'Yield'])
X_yield = df_yield.drop('Yield', axis=1)
y_yield = df_yield['Yield']

yield_model = RandomForestRegressor(n_estimators=50, random_state=42)
yield_model.fit(X_yield, y_yield)

# Also save the crop encoder for yield prediction
le = LabelEncoder()
le.fit(crops)

with open('models/yield_model.pkl', 'wb') as f:
    pickle.dump({'model': yield_model, 'encoder': le}, f)
print("Yield Prediction Model saved.")

print("Models generated successfully!")
