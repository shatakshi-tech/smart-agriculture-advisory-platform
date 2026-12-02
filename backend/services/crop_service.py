
import joblib
import pandas as pd

from pathlib import Path


# Locate the project root
PROJECT_ROOT = Path(__file__).resolve().parents[2]

MODEL_PATH = (
    PROJECT_ROOT
    / "machine_learning"
    / "trained_models"
    / "crop_recommendation_model.pkl"
)

ENCODER_PATH = (
    PROJECT_ROOT
    / "machine_learning"
    / "trained_models"
    / "crop_label_encoder.pkl"
)


# Load trained artifacts
model = joblib.load(MODEL_PATH)
label_encoder = joblib.load(ENCODER_PATH)


def recommend_crop(data):

    input_data = pd.DataFrame([data])

    prediction = model.predict(input_data)

    predicted_crop = label_encoder.inverse_transform(
        prediction
    )[0]

    probabilities = model.predict_proba(input_data)

    confidence = float(probabilities.max() * 100)

    return {
        "recommended_crop": predicted_crop,
        "model_confidence_percent": round(confidence, 2)
    }
