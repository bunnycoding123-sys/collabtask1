from fastapi import APIRouter, WebSocket

router = APIRouter()

@router.websocket("/ws/{board_id}")
async def meeting_ws(websocket: WebSocket, board_id: int):
    await websocket.accept()
    await websocket.send_text(f"Connected to board {board_id}")
    await websocket.close()
