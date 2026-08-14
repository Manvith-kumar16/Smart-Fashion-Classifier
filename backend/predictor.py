import torch
from PIL import Image
import io
from model_loader import model_manager

def predict_image(image_bytes: bytes):
    if not model_manager.is_loaded:
        return {"error": "Model is not loaded. Please ensure the model files are present in backend/model/."}

    try:
        # Load and convert image to RGB
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        # Preprocess the image
        inputs = model_manager.processor(images=image, return_tensors="pt")
        
        # Move inputs to device
        inputs = {k: v.to(model_manager.device) for k, v in inputs.items()}

        with torch.no_grad():
            outputs = model_manager.model(**inputs)
            
            # Get probabilities using softmax
            probabilities = torch.softmax(outputs.logits, dim=-1)[0]
            
            # Get top 5 predictions
            top_probs, top_indices = torch.topk(probabilities, k=min(5, len(probabilities)), dim=-1)
            
            # Format results
            top_predictions = []
            for prob, idx in zip(top_probs, top_indices):
                label_id = idx.item()
                category = model_manager.model.config.id2label[label_id]
                display_name = format_display_name(category)
                confidence = round(prob.item() * 100, 2)
                top_predictions.append({
                    "category": category,
                    "display_name": display_name,
                    "confidence": confidence
                })
            
            primary_prediction = top_predictions[0]
            
            return {
                "success": True,
                "prediction": primary_prediction,
                "top_predictions": top_predictions
            }
            
    except Exception as e:
        import traceback
        traceback.print_exc()
        return {"error": "Inference failure: " + str(e)}

def format_display_name(category: str) -> str:
    return category.replace("_", " ").title()
