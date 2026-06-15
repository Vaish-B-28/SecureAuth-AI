# Lip Synchronization Experiment

## Objective

To develop a lip synchronization verification subsystem capable of detecting whether observed facial mouth movements are synchronized with the corresponding speech audio.

This module serves as an additional liveness verification layer designed to strengthen resistance against replay attacks, manipulated videos, and deepfake content.

---

## Methodology

### Face Landmark Detection

MediaPipe FaceMesh was used to detect facial landmarks for each frame of the input video.

Configuration:

* max_num_faces = 1
* refine_landmarks = True

A total of 468 facial landmarks are generated for each detected face.

---

## Lip Signal Extraction

The following landmarks were selected:

* Upper Lip: Landmark 13
* Lower Lip: Landmark 14

For every frame:

```python
mouth_opening = abs(
    upper.y - lower.y
)
```

The mouth opening value was recorded to create a temporal lip movement signal.

This signal represents the variation of mouth opening while the subject is speaking.

---

## Audio Signal Extraction

Audio was extracted from the input video using MoviePy.

The extracted audio stream was processed using Librosa.

Feature Used:

* RMS Energy

```python
rms = librosa.feature.rms(y=y)[0]
```

The RMS sequence represents speech energy over time.

---

## Synchronization Score

The lip movement signal and audio RMS signal were:

1. Resampled to a common length
2. Normalized
3. Compared using cross-correlation

The synchronization score was computed as:

```python
score = max_correlation
```

The resulting score is normalized to the range:

```text
0.0 → No synchronization
1.0 → Perfect synchronization
```

---

## Experimental Setup

### Test Case 1

Input:

* Video containing speech audio
* Visible mouth movements

Results:

* Lip Frames: 138
* Audio Frames: 202
* Synchronization Score: 0.345

---

### Test Case 2

Input:

* Same video
* Audio removed (muted)

Results:

* Lip Frames: 343
* Audio Frames: 501
* Synchronization Score: 0.000

---

## Observations

1. The system successfully extracted mouth movement information from video frames.
2. The system successfully extracted speech energy information from audio.
3. Videos containing speech produced a non-zero synchronization score.
4. Muted videos produced a synchronization score of zero.
5. The synchronization module can therefore distinguish between synchronized speech and missing audio.

---

## Limitations

The current implementation uses handcrafted signal correlation techniques.

More advanced approaches such as:

* SyncNet
* Wav2Lip embeddings
* Deep audiovisual transformers

may improve synchronization accuracy but require significantly larger datasets and computational resources.

---

## Conclusion

A functional lip synchronization verification module was successfully developed using MediaPipe FaceMesh, MoviePy, Librosa, and signal correlation techniques.

The module demonstrated the ability to detect synchronization differences between genuine speaking videos and muted videos, making it suitable for integration into the SecureAuth AI multimodal authentication framework.

The generated synchronization score will be combined with face liveness and voice liveness scores within the Fusion Engine to produce the final authentication trust score.
