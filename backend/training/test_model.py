from pathlib import Path
import joblib

from backend.modules.face_liveness import FaceLivenessExtractor

model = joblib.load(
    "backend/models/face_model.joblib"
)

extractor = FaceLivenessExtractor()

image = list(
    Path("datasets/face/CASIA-FASD/test/live").glob("*.png")
)[0]

features = extractor.extract_features(image)

prediction = model.predict([features])[0]

probability = model.predict_proba([features])[0]

print("Prediction:", prediction)
print("Probabilities:", probability)