# Smart Fashion Classifier

A complete full-stack web application designed for a Neural Networks and Deep Learning mini project to automate fashion product categorization using a custom DeepFashion2 trained model.

## What it does

The application allows users to upload a clothing image and uses a deep learning model to automatically predict its fashion category and confidence score.

## Machine Learning Architecture

```text
Uploaded Image
       ↓
MODA Fashion DeepFashion2 (OpenCLIP Pretrained)
       ↓
Feature Extraction
       ↓
L2 Feature Normalization
       ↓
Custom Trained Classification Head
       ↓
Softmax
       ↓
Fashion Category
```

## Dataset

This project uses the **DeepFashion2** dataset. 
*Note: The dataset is ONLY used for training the custom classification head. It is NOT required to run this inference website.*

## Models Used

1. **Pretrained Backbone**: `HopitAI/moda-fashion-deepfashion2` via OpenCLIP
2. **Custom Classifier**: `smart_fashion_classifier.pth`
3. **Class Labels**: `classes.npy`

## How to add your trained model

Before the application can analyze images, you must place your trained model files into the backend:

1. Copy `smart_fashion_classifier.pth` to `backend/model/smart_fashion_classifier.pth`
2. Copy `classes.npy` to `backend/model/classes.npy`

If the files are missing, the backend will still start and gracefully report that the model is missing.

## Getting Started

### 1. Run the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
The FastAPI server will start on `http://localhost:8000`.

### 2. Run the Frontend

In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
The React development server will start, typically on `http://localhost:5173`.

## API Documentation

The backend provides the following endpoints:

- `GET /health` : Returns the status of the server and whether the model is loaded.
- `POST /predict` : Accepts a multipart form data `file` (image) and returns the top 3 category predictions and confidence scores.

## Built With

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide React
- **Backend**: FastAPI, PyTorch, OpenCLIP, Pillow
- **Deployment Ready**: Vite environment variables and generic CORS setup.
