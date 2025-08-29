from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.auth import routes as auth_routes
from app.boards import routes as board_routes
from app.meeting import routes as meeting_routes  # ✅ fixed folder name
from app.export import routes as export_routes
from app.admin import routes as admin_routes

app = FastAPI(title="CollabTask Backend")

# Allow frontend access
origins = [
    "http://localhost:8080",  # Vite frontend dev server
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(board_routes.router, prefix="/boards", tags=["Boards"])
app.include_router(meeting_routes.router, prefix="/meeting", tags=["Meeting"])
app.include_router(export_routes.router, prefix="/export", tags=["Export"])
app.include_router(admin_routes.router, prefix="/admin", tags=["Admin"])

@app.get("/")
def root():
    return {"message": "CollabTask Backend is Running"}
