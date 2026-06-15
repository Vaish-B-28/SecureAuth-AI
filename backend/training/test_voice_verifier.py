from backend.modules.voice_verifier import (
    VoiceVerifier
)

verifier = VoiceVerifier()

# Extract audio manually

score = verifier.verify(
    "sample_video.mp4"
)

print("Voice Score:", score)

features = verifier.extractor.extract_features(
    "temp_audio.wav"
)

probs = verifier.model.predict_proba(
    [features]
)[0]

print("Probabilities:", probs)

print("Classes:", verifier.model.classes_)