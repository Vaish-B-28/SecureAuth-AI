import librosa
import numpy as np


class VoiceLivenessExtractor:

    def extract_features(self, audio_path):

        y, sr = librosa.load(
            audio_path,
            sr=22050
        )

        # Normalize volume

        y = librosa.util.normalize(y)

        # Remove leading/trailing silence

        y, _ = librosa.effects.trim(y,top_db=20)

        features = []

        # MFCC

        mfcc = librosa.feature.mfcc(
            y=y,
            sr=sr,
            n_mfcc=40
        )

        features.extend(np.mean(mfcc, axis=1))
        features.extend(np.std(mfcc, axis=1))

        # Delta MFCC

        delta = librosa.feature.delta(mfcc)

        features.extend(np.mean(delta, axis=1))
        features.extend(np.std(delta, axis=1))

        # Delta-Delta

        delta2 = librosa.feature.delta(
            mfcc,
            order=2
        )

        features.extend(np.mean(delta2, axis=1))
        features.extend(np.std(delta2, axis=1))

        # Spectral Centroid

        centroid = librosa.feature.spectral_centroid(
            y=y,
            sr=sr
        )

        features.append(np.mean(centroid))
        features.append(np.std(centroid))

        rolloff = librosa.feature.spectral_rolloff(
            y=y,
            sr=sr
        )

        features.append(np.mean(rolloff))
        features.append(np.std(rolloff))

        bandwidth = librosa.feature.spectral_bandwidth(
            y=y,
            sr=sr
        )

        features.append(np.mean(bandwidth))
        features.append(np.std(bandwidth))

        # Zero Crossing Rate

        zcr = librosa.feature.zero_crossing_rate(y)

        features.append(np.mean(zcr))
        features.append(np.std(zcr))

        # RMS Energy

        rms = librosa.feature.rms(y=y)

        features.append(np.mean(rms))
        features.append(np.std(rms))

        # Chroma

        chroma = librosa.feature.chroma_stft(
            y=y,
            sr=sr
        )

        features.extend(np.mean(chroma, axis=1))
        features.extend(np.std(chroma, axis=1))

        return np.array(
            features,
            dtype=np.float32
        )