from pathlib import Path

from backend.modules.voice_verifier import (
    VoiceVerifier
)

verifier = VoiceVerifier()

audio_dir = Path("voice_test")

total = 0
correct = 0

print("\nPHONE RECORDING TESTS\n")

for audio_file in audio_dir.glob("*.wav"):

    result = verifier.verify_audio(
        str(audio_file)
    )

    prediction = result["prediction"]

    # all files are genuine

    if prediction == 1:
        correct += 1

    total += 1

    print(
        f"{audio_file.name:20} | "
        f"Pred={prediction} | "
        f"Spoof={result['spoof_probability']:.4f} | "
        f"Bonafide={result['bonafide_probability']:.4f}"
    )

print("\n------------------------")

print(
    f"Accuracy = {correct}/{total}"
)

print(
    f"Accuracy % = {(correct/total)*100:.2f}"
)