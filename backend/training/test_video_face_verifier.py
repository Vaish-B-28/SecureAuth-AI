from backend.modules.video_face_verifier import (
    VideoFaceVerifier
)

verifier = VideoFaceVerifier()

result = verifier.verify(
    "sample_video.mp4",
    blink_count=2
)

print(result)