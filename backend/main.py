
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routes.crop_routes import router as crop_router

app = FastAPI(
    title="Smart Agriculture Advisory Platform",
    description="AI-powered agriculture advisory system",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Smart Agriculture Advisory Platform",
        "status": "Running"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

app.include_router(crop_router)
