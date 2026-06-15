from backend.modules.lip_sync import (
    LipSyncVerifier
)

import matplotlib.pyplot as plt

verifier = LipSyncVerifier()

lip_signal = verifier.extract_lip_signal(
    "sample_video.mp4"
)

audio_signal = verifier.extract_audio_signal(
    "sample_video.mp4"
)

score = verifier.compute_sync_score(
    lip_signal,
    audio_signal
)

print("Lip Length:", len(lip_signal))
print("Audio Length:", len(audio_signal))
print("Sync Score:", score)

plt.figure(figsize=(12,4))
plt.plot(lip_signal)
plt.title("Lip Signal")
plt.show()

plt.figure(figsize=(12,4))
plt.plot(audio_signal)
plt.title("Audio Signal")
plt.show()