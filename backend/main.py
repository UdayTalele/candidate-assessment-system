from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import quiz

app = FastAPI(title="MCQ Assessment API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(quiz.router, prefix="/api", tags=["quiz"])

@app.get("/")
async def root():
    return {"message": "MCQ Assessment API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}