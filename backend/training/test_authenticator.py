from backend.modules.authenticator import (
    Authenticator
)

auth = Authenticator()

result = auth.authenticate(
    "sample_video.mp4",
    blink_count=2
)

print(result)