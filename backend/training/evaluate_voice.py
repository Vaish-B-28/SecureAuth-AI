from pathlib import Path
import numpy as np
import joblib

from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    accuracy_score
)

from backend.modules.voice_liveness import (
    VoiceLivenessExtractor
)

extractor = VoiceLivenessExtractor()

model = joblib.load(
    "backend/models/voice_model.joblib"
)

PROTOCOL = Path(
    "datasets/voice/ASVspoof2019/LA/LA/ASVspoof2019_LA_cm_protocols/ASVspoof2019.LA.cm.dev.trl.txt"
)

AUDIO_DIR = Path(
    "datasets/voice/ASVspoof2019/LA/LA/ASVspoof2019_LA_dev/flac"
)

X_test = []
y_test = []

print("Loading DEV dataset...")

with open(PROTOCOL, "r") as f:

    for line in f:

        parts = line.strip().split()

        file_id = parts[1]
        label = parts[-1]

        audio_path = AUDIO_DIR / f"{file_id}.flac"

        if not audio_path.exists():
            continue

        features = extractor.extract_features(
            audio_path
        )

        X_test.append(features)

        y_test.append(
            1 if label == "bonafide" else 0
        )

X_test = np.array(X_test)
y_test = np.array(y_test)

print("Feature Shape:", X_test.shape)

print("Running Evaluation...")

preds = model.predict(X_test)

print("\nAccuracy:")
print(
    accuracy_score(
        y_test,
        preds
    )
)

print("\nClassification Report:")
print(
    classification_report(
        y_test,
        preds
    )
)

print("\nConfusion Matrix:")
print(
    confusion_matrix(
        y_test,
        preds
    )
)