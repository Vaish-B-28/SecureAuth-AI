import cv2
import mediapipe as mp
import numpy as np


class BlinkDetector:

    def __init__(self):

        self.mp_face_mesh = mp.solutions.face_mesh

        self.face_mesh = self.mp_face_mesh.FaceMesh(
            static_image_mode=False,
            max_num_faces=1,
            refine_landmarks=True
        )

        self.ear_threshold = 0.18

        self.eye_closed = False
        self.blink_count = 0

    def euclidean(self, p1, p2):

        return np.linalg.norm(
            np.array(p1) - np.array(p2)
        )

    def compute_ear(self, eye_points):

        p1, p2, p3, p4, p5, p6 = eye_points

        vertical1 = self.euclidean(p2, p6)
        vertical2 = self.euclidean(p3, p5)

        horizontal = self.euclidean(p1, p4)

        return (
            vertical1 + vertical2
        ) / (2.0 * horizontal)

    def get_eye_points(self, face, ids, w, h):

        points = []

        for idx in ids:

            lm = face.landmark[idx]

            points.append(
                (lm.x * w, lm.y * h)
            )

        return points

    def detect(self, frame):

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = self.face_mesh.process(rgb)

        if not results.multi_face_landmarks:
            return None, self.blink_count

        face = results.multi_face_landmarks[0]

        h, w, _ = frame.shape

        # Left eye
        left_ids = [33, 160, 158, 133, 153, 144]

        # Right eye
        right_ids = [362, 385, 387, 263, 373, 380]

        left_eye = self.get_eye_points(
            face,
            left_ids,
            w,
            h
        )

        right_eye = self.get_eye_points(
            face,
            right_ids,
            w,
            h
        )

        left_ear = self.compute_ear(left_eye)

        right_ear = self.compute_ear(right_eye)

        ear = (left_ear + right_ear) / 2

        # Blink logic

        if ear < self.ear_threshold:
            self.eye_closed = True

        elif self.eye_closed and ear > self.ear_threshold:

            self.blink_count += 1

            self.eye_closed = False

        return ear, self.blink_count