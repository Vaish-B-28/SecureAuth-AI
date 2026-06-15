from pathlib import Path

from backend.modules.face_liveness import FaceLivenessExtractor

extractor = FaceLivenessExtractor()

sample = list(
    Path("datasets/face/CASIA-FASD/train/live").glob("*.png")
)[0]

features = extractor.extract_features(sample)

print("Feature Length:", len(features))