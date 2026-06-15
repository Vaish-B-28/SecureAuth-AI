from pathlib import Path

from backend.modules.face_verifier import FaceVerifier

verifier = FaceVerifier()

live_images = list(
    Path(
        "datasets/face/CASIA-FASD/test/live"
    ).glob("*.png")
)

for i in range(10):

    result = verifier.verify(
        live_images[i],
        blink_count=2
    )

    print(
        i,
        result["texture_score"]
    )