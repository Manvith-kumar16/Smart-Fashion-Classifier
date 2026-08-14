# Smart Fashion Classifier

## Overview

E-commerce platforms receive large numbers of fashion product images. Manually categorizing products is time-consuming and can lead to inconsistent categorization. 

Smart Fashion Classifier automatically predicts the fashion article type from a product image using a modern deep learning vision model. 

## Features

- AI fashion image classification
- 141 article types
- Men and women fashion products
- Boys and girls products
- Unisex products
- Top-5 predictions
- Confidence scores
- Drag-and-drop image upload
- FastAPI inference API
- React frontend
- Local pretrained model

## Dataset

This project utilizes the **Fashion Product Images Dataset** context for classification targets. 

The dataset contains approximately 44K product records and metadata including gender, master category, subcategory, article type, colour, season, year and usage.

- **Target:** `articleType`

*Note: The dataset was used for evaluation and development. It is NOT required at runtime, as the application relies entirely on the fine-tuned pretrained model.*

## Pretrained Model

- **Model:** `prithivMLmods/Fashion-Product-articleType`

The model is based on the SigLIP vision architecture and is already fine-tuned for 141 fashion article types. The local model is stored in:

`backend/model/`

## Model Files

The `backend/model/` directory must contain:
- `model.safetensors`: The model weights.
- `config.json`: The model architecture and label mappings (id2label).
- `preprocessor_config.json`: Configuration for the AutoImageProcessor.
- `class_mapping.json`: A reference file containing the mapping of class indices to names.

## Architecture

User
 ↓
React Frontend
 ↓
FastAPI
 ↓
AutoImageProcessor
 ↓
Fashion Product Article Type Model
 ↓
Softmax
 ↓
Top-5 Predictions
 ↓
Frontend

## Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## API

### `GET /health`
Returns the status of the backend and whether the model is loaded successfully.
```json
{
    "status": "ok",
    "model_loaded": true,
    "model": "Fashion-Product-articleType",
    "num_classes": 141,
    "device": "cpu"
}
```

### `GET /categories`
Returns all 141 supported fashion article type categories dynamically loaded from the model config.
```json
{
    "count": 141,
    "categories": [
        "Tshirts",
        "Shirts",
        "Casual Shoes",
        ...
    ]
}
```

### `POST /predict`
Submit an image file to receive the top 5 predicted article types.
**Request:** `multipart/form-data` with `file` key.
**Response:**
```json
{
    "success": true,
    "prediction": {
        "category": "Tshirts",
        "display_name": "Tshirts",
        "confidence": 94.52
    },
    "top_predictions": [
        {
            "category": "Tshirts",
            "display_name": "Tshirts",
            "confidence": 94.52
        },
        ...
    ]
}
```

## Model Integration

The backend loads the model from the local `backend/model/` directory using Hugging Face Transformers' `AutoImageProcessor.from_pretrained()` and `AutoModelForImageClassification.from_pretrained()`. 

The model is loaded once at application startup to ensure fast inference speeds.

## Project Structure
```
backend/
├── model/
│   ├── class_mapping.json
│   ├── config.json
│   ├── model.safetensors
│   └── preprocessor_config.json
├── main.py
├── model_loader.py
├── predictor.py
└── requirements.txt
frontend/
├── src/
│   ├── components/
│   ├── services/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── tailwind.config.js
```

## Evaluation

The model was evaluated separately on the Fashion Product Images Dataset to ensure accuracy on the 141 classes. 

## Limitations

- Prediction quality heavily depends on image quality, lighting, and angle.
- Some visually similar fashion categories can be difficult to distinguish.
- Confidence is a model probability score via softmax, not an absolute guarantee.
- Model performance depends on the distribution of the input images compared to the training dataset.
