import joblib
import numpy as np

from backend.modules.face_liveness import (
    FaceLivenessExtractor
)


class FaceVerifier:

    def __init__(self):

        self.extractor = FaceLivenessExtractor()

        self.model = joblib.load(
            "backend/models/face_model_v2.joblib"
        )

    def get_blink_score(
        self,
        blink_count
    ):

        if blink_count >= 2:
            return 1.0

        if blink_count == 1:
            return 0.5

        return 0.0

    def verify(
        self,
        image_path,
        blink_count
    ):

        features = self.extractor.extract_features(
            image_path
        )

        features = np.array(
            features
        ).reshape(1, -1)

        probs = self.model.predict_proba(
            features
        )[0]

        texture_score = float(
            probs[1]
        )

        blink_score = self.get_blink_score(
            blink_count
        )

        face_score = (
            0.8 * texture_score +
            0.2 * blink_score
        )

        return {
            "texture_score": texture_score,
            "blink_score": blink_score,
            "face_score": face_score
        }