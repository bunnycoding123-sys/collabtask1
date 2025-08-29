from fastapi import APIRouter

router = APIRouter()

@router.get("/roles")
def get_roles():
    return ["Admin", "Moderator", "Member", "Viewer"]
