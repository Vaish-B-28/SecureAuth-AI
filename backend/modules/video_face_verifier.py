import cv2
import tempfile

from backend.modules.face_verifier import (
    FaceVerifier
)


class VideoFaceVerifier:

    def __init__(self):

        self.verifier = FaceVerifier()

    def verify(
        self,
        video_path,
        blink_count=2
    ):

        cap = cv2.VideoCapture(
            str(video_path)
        )

        success, frame = cap.read()

        cap.release()

        if not success:
            raise Exception(
                "Could not read video."
            )

        temp_file = tempfile.NamedTemporaryFile(
            suffix=".jpg",
            delete=False
        )

        frame_path = temp_file.name

        cv2.imwrite(
            frame_path,
            frame
        )

        return self.verifier.verify(
            frame_path,
            blink_count
        )