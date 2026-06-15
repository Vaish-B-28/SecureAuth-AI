from pathlib import Path
import numpy as np
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
from xgboost import XGBClassifier

from backend.modules.voice_liveness import VoiceLivenessExtractor

PROTOCOL = Path(
    "datasets/voice/ASVspoof2019/LA/LA/ASVspoof2019_LA_cm_protocols/ASVspoof2019.LA.cm.train.trn.txt"
)

AUDIO_DIR = Path(
    "datasets/voice/ASVspoof2019/LA/LA/ASVspoof2019_LA_train/flac"
)

extractor = VoiceLivenessExtractor()


def load_data():

    bonafide = []
    spoof = []

    with open(PROTOCOL, "r") as f:

        for line in f:

            parts = line.strip().split()

            file_id = parts[1]
            label = parts[-1]

            audio_path = AUDIO_DIR / f"{file_id}.flac"

            if label == "bonafide":
                bonafide.append(audio_path)
            else:
                spoof.append(audio_path)


    CUSTOM_REAL = Path(
        "datasets/voice/custom_real"
    )

    if CUSTOM_REAL.exists():

        for wav_file in CUSTOM_REAL.glob("*.wav"):

            bonafide.append(wav_file)

    print("Custom Real Samples:", len(list(CUSTOM_REAL.glob('*.wav'))))
    files = bonafide + spoof
    labels = [1] * len(bonafide) + [0] * len(spoof)

    return files, labels


if __name__ == "__main__":

    files, labels = load_data()

    print("Balanced Samples:", len(files))

    X = []
    y = []

    for i, file in enumerate(files):

        features = extractor.extract_features(file)

        X.append(features)
        y.append(labels[i])

        if (i + 1) % 250 == 0:
            print(f"{i+1}/{len(files)}")

    X = np.array(X)
    y = np.array(y)

    print("Feature Shape:", X.shape)

    X_train, X_val, y_train, y_val = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    model = XGBClassifier(
    n_estimators=300,
    max_depth=5,
    learning_rate=0.05,
    subsample=0.8,
    colsample_bytree=0.8,
    eval_metric="logloss",
    random_state=42
    )

    print("Training...")

    model.fit(X_train, y_train)

    preds = model.predict(X_val)

    print(classification_report(
        y_val,
        preds
    ))

    Path("backend/models").mkdir(
        parents=True,
        exist_ok=True
    )

    joblib.dump(
        model,
        "backend/models/voice_model.joblib"
    )

    print("Voice Model Saved!")