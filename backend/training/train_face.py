from pathlib import Path
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
from xgboost import XGBClassifier
import joblib

from backend.modules.face_liveness import FaceLivenessExtractor


DATASET = Path("datasets/face/CASIA-FASD")

extractor = FaceLivenessExtractor()


def load_data():

    X = []
    y = []

    print("Loading LIVE images...")

    live_images = list(
        (DATASET / "train" / "live").glob("*.png")
    )

    spoof_images = list(
        (DATASET / "train" / "spoof").glob("*.png")
    )

    # IMPORTANT:
    # Use a subset first

    live_images = live_images[:10000]
    spoof_images = spoof_images[:10000]

    print("Processing LIVE images...")

    for i, img in enumerate(live_images):

        features = extractor.extract_features(img)

        X.append(features)
        y.append(1)

        if (i + 1) % 1000 == 0:
            print(f"LIVE: {i+1}/{len(live_images)}")


    print("Processing SPOOF images...")

    for i, img in enumerate(spoof_images):

        features = extractor.extract_features(img)

        X.append(features)
        y.append(0)

        if (i + 1) % 1000 == 0:
            print(f"SPOOF: {i+1}/{len(spoof_images)}")
    
    return np.array(X), np.array(y)


if __name__ == "__main__":

    print("Extracting Features...")

    X, y = load_data()

    print("Feature Matrix Shape:", X.shape)

    X_train, X_val, y_train, y_val = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    model = XGBClassifier(
    n_estimators=200,
    max_depth=8,
    learning_rate=0.05,
    subsample=0.8,
    colsample_bytree=0.8,
    eval_metric="logloss",
    random_state=42
)

    print("Training Model...")

    model.fit(X_train, y_train)

    preds = model.predict(X_val)

    print(classification_report(y_val, preds))

    Path("backend/models").mkdir(
        parents=True,
        exist_ok=True
    )

    joblib.dump(
    model,
    "backend/models/face_model_v2.joblib"
    )

    print("Model Saved!")