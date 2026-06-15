from backend.modules.fusion import (
    FusionEngine
)

fusion = FusionEngine()

result = fusion.verify(
    face_score=0.92,
    voice_score=0.95,
    sync_score=0.35
)

print(result)