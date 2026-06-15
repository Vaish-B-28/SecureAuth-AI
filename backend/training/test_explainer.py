from backend.modules.explainer import (
    Explainer
)

explainer = Explainer()

report = explainer.generate_report(

    face_result={
        "texture_score": 0.618,
        "blink_score": 1.0
    },

    voice_result={
        "prediction": 0
    },

    sync_score=0.345,

    trust_score=0.386,

    decision="REJECTED"
)

print(report)