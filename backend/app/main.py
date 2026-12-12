
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.upload import router as upload_router
from app.routes.documents import router as documents_router
from app.routes.chat import router as chat_router

app = FastAPI(
    title="EduMind AI",
    description="AI-powered Learning and Knowledge Assistant",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to EduMind AI",
        "status": "Backend is running"
    }


# PDF Upload API
app.include_router(
    upload_router,
    prefix="/api",
    tags=["Document Upload"]
)

# PDF Processing API
app.include_router(
    documents_router,
    prefix="/api/documents",
    tags=["Document Processing"]
)

# AI Chat API
app.include_router(
    chat_router,
    prefix="/api",
    tags=["AI Chat"]
)
