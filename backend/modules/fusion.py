class FusionEngine:

    def __init__(
        self,
        face_weight=0.4,
        voice_weight=0.3,
        sync_weight=0.3
    ):

        self.face_weight = face_weight
        self.voice_weight = voice_weight
        self.sync_weight = sync_weight

    def verify(
        self,
        face_score,
        voice_score,
        sync_score
    ):

        # Hard penalties

        if voice_score < 0.50:
            return {
                "face_score": float(face_score),
                "voice_score": float(voice_score),
                "sync_score": float(sync_score),
                "trust_score": float(voice_score),
                "decision": "REJECTED"
            }

        if sync_score < 0.25:
            return {
                "face_score": float(face_score),
                "voice_score": float(voice_score),
                "sync_score": float(sync_score),
                "trust_score": float(sync_score),
                "decision": "REJECTED"
            }

        trust_score = (
            0.45 * face_score +
            0.45 * voice_score +
            0.10 * sync_score
        )

        decision = (
            "APPROVED"
            if trust_score >= 0.60
         else "REJECTED"
        )

        return {
            "face_score": float(face_score),
            "voice_score": float(voice_score),
            "sync_score": float(sync_score),
            "trust_score": float(trust_score),
            "decision": decision
        }