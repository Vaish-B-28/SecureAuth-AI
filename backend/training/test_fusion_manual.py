from backend.modules.fusion import FusionEngine

fusion = FusionEngine()

print(
    fusion.verify(
        face_score=0.695,
        voice_score=0.95,
        sync_score=0.345
    )
)