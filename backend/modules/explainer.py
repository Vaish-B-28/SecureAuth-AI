class Explainer:

    def generate_report(
        self,
        face_result,
        voice_result,
        sync_score,
        trust_score,
        decision
    ):

        reasons = []

        if face_result[
            "texture_score"
        ] < 0.5:

            reasons.append(
                "Facial texture indicates possible spoofing."
            )

        if face_result[
            "blink_score"
        ] == 0:

            reasons.append(
                "No blink activity detected."
            )

        if voice_result[
            "prediction"
        ] == 0:

            reasons.append(
                "Voice model classified the audio as spoofed."
            )

        if sync_score < 0.3:

            reasons.append(
                "Weak lip-audio synchronization."
            )

        if len(reasons) == 0:

            reasons.append(
                "All biometric checks passed."
            )

        return {

            "decision":
                decision,

            "trust_score":
                round(
                    trust_score,
                    3
                ),

            "reasons":
                reasons
        }