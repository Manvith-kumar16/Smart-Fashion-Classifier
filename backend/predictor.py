import torch
from PIL import Image
import io
from model_loader import model_manager

def predict_image(image_bytes: bytes):
    if not model_manager.is_loaded:
        return {"error": "Model is not loaded. Please upload the model files."}

    try:
        # Load and convert image to RGB
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        # Preprocess the image
        input_tensor = model_manager.preprocess_val(image).unsqueeze(0).to(model_manager.device)

        with torch.no_grad():
            # Extract features using OpenCLIP backbone
            features = model_manager.backbone.encode_image(input_tensor)
            
            # Normalize features (L2 normalization)
            features = features / features.norm(dim=-1, keepdim=True).clamp(min=1e-8)
            
            # Pass through custom classification head
            outputs = model_manager.classifier_head(features)
            
            # Get probabilities
            probabilities = torch.softmax(outputs, dim=1)[0]
            
            # Get top predictions
            top_probs, top_indices = torch.topk(probabilities, min(3, len(model_manager.class_names)))
            
            # Format results
            top_predictions = []
            for prob, idx in zip(top_probs, top_indices):
                category = model_manager.class_names[idx.item()]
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
        return {"error": str(e)}

def format_display_name(category: str) -> str:
    # Converts "short_sleeve_top" to "Short Sleeve Top"
    return category.replace("_", " ").title()
