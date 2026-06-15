from pathlib import Path
import numpy as np
import joblib

from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    accuracy_score
)

from backend.modules.face_liveness import FaceLivenessExtractor

DATASET = Path("datasets/face/CASIA-FASD")

model = joblib.load(
    "backend/models/face_model_v2.joblib"
)

extractor = FaceLivenessExtractor()

X_test = []
y_test = []

print("Loading TEST LIVE images...")

live_images = list(
    (DATASET / "test" / "live").glob("*.png")
)

spoof_images = list(
    (DATASET / "test" / "spoof").glob("*.png")
)

# Use a manageable subset first
live_images = live_images[:2000]
spoof_images = spoof_images[:2000]

for img in live_images:

    features = extractor.extract_features(img)

    X_test.append(features)
    y_test.append(1)

for img in spoof_images:

    features = extractor.extract_features(img)

    X_test.append(features)
    y_test.append(0)

X_test = np.array(X_test)
y_test = np.array(y_test)

print("Running Evaluation...")

preds = model.predict(X_test)

print("\nAccuracy:")
print(accuracy_score(y_test, preds))

print("\nClassification Report:")
print(classification_report(y_test, preds))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, preds))