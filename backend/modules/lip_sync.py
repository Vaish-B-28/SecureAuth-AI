import cv2
import mediapipe as mp
import numpy as np
import librosa
from moviepy import VideoFileClip
from scipy.signal import resample
import numpy as np
from scipy.ndimage import gaussian_filter1d

class LipSyncVerifier:

    def __init__(self):

        self.face_mesh = mp.solutions.face_mesh.FaceMesh(
            static_image_mode=False,
            max_num_faces=1,
            refine_landmarks=True
        )

    def extract_lip_signal(self, video_path):

        cap = cv2.VideoCapture(str(video_path))

        signal = []

        while True:

            success, frame = cap.read()

            if not success:
                break

            rgb = cv2.cvtColor(
                frame,
                cv2.COLOR_BGR2RGB
            )

            results = self.face_mesh.process(rgb)

            if results.multi_face_landmarks:

                face = results.multi_face_landmarks[0]

                upper = face.landmark[13]
                lower = face.landmark[14]

                mouth_opening = (abs(upper.y - lower.y)/abs(face.landmark[10].y - face.landmark[152].y)) * 100

                signal.append(
                    mouth_opening
                )

        cap.release()

        return np.array(signal)

    def extract_audio_signal(self, video_path):

        temp_audio = "temp_audio.wav"

        video = VideoFileClip(
            str(video_path)
        )

        video.audio.write_audiofile(
            temp_audio,
            logger=None
        )

        y, sr = librosa.load(
            temp_audio,
            sr=22050
        )

        rms = librosa.feature.rms(
            y=y
        )[0]

        return rms
    

    def compute_sync_score(
        self,
        lip_signal,
        audio_signal
    ):

        target_len = 200

        lip_signal = resample(
            lip_signal,
            target_len
        )

        audio_signal = resample(
            audio_signal,
            target_len
        )

        lip_signal = gaussian_filter1d(
            lip_signal,
            sigma=2
        )

        audio_signal = gaussian_filter1d(
            audio_signal,
            sigma=2
        )

        lip_signal = (
            lip_signal - np.mean(lip_signal)
            ) / (
            np.std(lip_signal) + 1e-8
        )

        audio_signal = (
            audio_signal - np.mean(audio_signal)
        ) / (
            np.std(audio_signal) + 1e-8
        )

        corr = np.correlate(
            lip_signal,
            audio_signal,
            mode="full"
        )

        max_corr = np.max(corr)

        score = max_corr / target_len

        return float(
            np.clip(score, 0, 1)
        )