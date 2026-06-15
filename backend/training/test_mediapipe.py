import mediapipe as mp

print("MediaPipe Version:", mp.__version__)

face_mesh = mp.solutions.face_mesh.FaceMesh()

print("FaceMesh Loaded Successfully")