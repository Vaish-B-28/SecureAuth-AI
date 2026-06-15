from pathlib import Path

from backend.modules.voice_liveness import (
    VoiceLivenessExtractor
)

extractor = VoiceLivenessExtractor()

sample = list(
    Path(
        "datasets/voice/ASVspoof2019/LA/LA/ASVspoof2019_LA_train/flac"
    ).glob("*.flac")
)[0]

features = extractor.extract_features(
    sample
)

print(
    "Feature Length:",
    len(features)
)