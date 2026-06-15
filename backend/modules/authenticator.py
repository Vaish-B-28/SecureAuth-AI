from backend.modules.video_face_verifier import (
    VideoFaceVerifier
)

from backend.modules.voice_verifier import (
    VoiceVerifier
)

from backend.modules.lip_sync import (
    LipSyncVerifier
)

from backend.modules.fusion import (
    FusionEngine
)

from backend.modules.explainer import (
    Explainer
)

class Authenticator:

    def __init__(self):

        self.face = VideoFaceVerifier()

        self.voice = VoiceVerifier()

        self.lips = LipSyncVerifier()

        self.fusion = FusionEngine()

        self.explainer = Explainer()

    def authenticate(
        self,
        video_path,
        blink_count=2
    ):

        face_result = self.face.verify(
            video_path,
            blink_count
        )

        voice_result = self.voice.verify(
            video_path
        )

        lip_signal = self.lips.extract_lip_signal(
            video_path
        )

        audio_signal = self.lips.extract_audio_signal(
            video_path
        )

        sync_score = self.lips.compute_sync_score(
            lip_signal,
            audio_signal
        )

        face_score = face_result[
            "face_score"
        ]

        voice_score = voice_result[
            "bonafide_probability"
        ]

        fusion_result = self.fusion.verify(
            face_score,
            voice_score,
            sync_score
        )

        report = self.explainer.generate_report(

            face_result,

            voice_result,

            sync_score,

            fusion_result[
                "trust_score"
            ],

            fusion_result[
                "decision"
            ]
        )

        return {

    "face_result":
        face_result,

    "voice_result":
        voice_result,

    "sync_score":
        sync_score,

    "trust_score":
        fusion_result[
            "trust_score"
        ],

    "decision":
        fusion_result[
            "decision"
        ],

    "report":
        report
}