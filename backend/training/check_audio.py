import librosa
import numpy as np

audio_path = r"C:\Users\VAISHN~1\AppData\Local\Temp\tmpuhq3omoi.wav"

y, sr = librosa.load(
    audio_path,
    sr=22050
)

print("Duration:",
      len(y) / sr)

print("Max Amplitude:",
      np.max(np.abs(y)))

print("Mean Amplitude:",
      np.mean(np.abs(y)))