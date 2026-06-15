from pathlib import Path
import tempfile
import joblib
import numpy as np

from moviepy import VideoFileClip

from backend.modules.voice_liveness import (
    VoiceLivenessExtractor
)


class VoiceVerifier:

    def __init__(self):

        self.extractor = VoiceLivenessExtractor()

        self.model = joblib.load(
            "backend/models/voice_model.joblib"
        )

    def verify(self, video_path):

        with tempfile.NamedTemporaryFile(
            suffix=".wav",
            delete=False
        ) as temp_audio:

            audio_path = temp_audio.name

        with VideoFileClip(str(video_path)) as video:
            print("Video Duration:", video.duration)
            print("Audio Track:", video.audio)

            if video.audio is None:

                return {
                    "prediction": 0,
                    "spoof_probability": 1.0,
                    "bonafide_probability": 0.0
                }

            video.audio.write_audiofile(
                audio_path,
                logger=None
            )

        
        features = self.extractor.extract_features(
            audio_path
        )

        probs = self.model.predict_proba(
            np.array([features])
        )[0]

        return {
            "prediction": int(self.model.predict(np.array([features]))[0] ),
            "spoof_probability": float(probs[0]),
            "bonafide_probability": float(probs[1])
        }
    
    def verify_audio(self, audio_path):

        features = self.extractor.extract_features(
            audio_path
        )

        probs = self.model.predict_proba(np.array([features]))[0]

        return {
            "prediction": int(
                self.model.predict(
                    np.array([features])
                )[0]
            ),
            "spoof_probability": float(probs[0]),
            "bonafide_probability": float(probs[1])
        }