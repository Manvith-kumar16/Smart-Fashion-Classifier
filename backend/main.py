from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from model_loader import model_manager
from predictor import predict_image

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load models on startup
    model_manager.load_models()
    yield
    # Clean up on shutdown if needed
    pass

app = FastAPI(
    title="Smart Fashion Classifier API",
    description="API for classifying fashion images using a Fashion-Product-articleType model.",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "model_loaded": model_manager.is_loaded,
        "model": "Fashion-Product-articleType",
        "num_classes": model_manager.num_classes,
        "device": model_manager.device.type if hasattr(model_manager.device, 'type') else str(model_manager.device)
    }

@app.get("/categories")
async def get_categories():
    if not model_manager.is_loaded:
        raise HTTPException(status_code=503, detail="Model is not loaded.")
    
    categories = list(model_manager.model.config.id2label.values())
    return {
        "count": len(categories),
        "categories": categories
    }

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not model_manager.is_loaded:
        raise HTTPException(
            status_code=503, 
            detail="Model is not loaded. Please ensure the model files are present in backend/model/."
        )

    # Validate file extension
    allowed_extensions = ["jpg", "jpeg", "png", "webp"]
    file_ext = file.filename.split(".")[-1].lower() if file.filename else ""
    if file_ext not in allowed_extensions:
        raise HTTPException(
            status_code=400, 
            detail="Invalid file type. Only JPG, JPEG, PNG, and WEBP are supported."
        )

    # Read image bytes
    try:
        contents = await file.read()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading file: {e}")
        
    # Check file size (approximate, max 10MB)
    if len(contents) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB.")

    # Predict
    result = predict_image(contents)
    
    if "error" in result:
        raise HTTPException(status_code=500, detail=result["error"])
        
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
