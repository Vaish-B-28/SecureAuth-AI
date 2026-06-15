from backend.modules.voice_liveness import (
    VoiceLivenessExtractor
)

import joblib
import numpy as np

extractor = VoiceLivenessExtractor()

model = joblib.load(
    "backend/models/voice_model.joblib"
)

features = extractor.extract_features(
    "temp_audio.wav"
)

prediction = model.predict(
    np.array([features])
)[0]

probs = model.predict_proba(
    np.array([features])
)[0]

print("Prediction:", prediction)
print("Probabilities:", probs)