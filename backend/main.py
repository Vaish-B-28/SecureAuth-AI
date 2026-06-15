from fastapi import (
    FastAPI,
    UploadFile,
    File
)

from fastapi.middleware.cors import CORSMiddleware
from fastapi import UploadFile, File
import tempfile
import shutil

from backend.modules.authenticator import (
    Authenticator
)
from backend.modules.voice_verifier import VoiceVerifier
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

authenticator = Authenticator()
voice_verifier = VoiceVerifier()

@app.get("/health")
def health():

    return {
        "status": "ok"
    }


@app.post("/auth/verify")
async def verify(
    video: UploadFile = File(...)
):

    with tempfile.NamedTemporaryFile(
        suffix=".mp4",
        delete=False
    ) as temp:

        shutil.copyfileobj(
            video.file,
            temp
        )

        temp_path = temp.name

    result = authenticator.authenticate(
        temp_path,
        blink_count=2
    )

    return result

@app.post("/audio/verify")
async def verify_audio(
    audio: UploadFile = File(...)
):

    with tempfile.NamedTemporaryFile(
        suffix=".wav",
        delete=False
    ) as temp:

        shutil.copyfileobj(
            audio.file,
            temp
        )

        temp_path = temp.name

    result = voice_verifier.verify_audio(
        temp_path
    )

    return result