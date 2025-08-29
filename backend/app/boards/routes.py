from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas

router = APIRouter()

@router.post("/")
def create_board(board: schemas.BoardCreate, db: Session = Depends(get_db)):
    new_board = models.Board(name=board.name, owner_id=1)  # For now, static owner
    db.add(new_board)
    db.commit()
    db.refresh(new_board)
    return {"message": "Board created", "board": new_board.name}

@router.get("/")
def get_boards(db: Session = Depends(get_db)):
    boards = db.query(models.Board).all()
    return boards
