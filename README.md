<div align="center">
  <h1>✨ Smart Fashion Classifier ✨</h1>
  <p><i>An AI-powered web application that instantly identifies fashion items from 141 distinct article types using deep learning.</i></p>
  
  [![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![PyTorch](https://img.shields.io/badge/PyTorch-%23EE4C2C.svg?style=for-the-badge&logo=PyTorch&logoColor=white)](https://pytorch.org/)
  [![Hugging Face](https://img.shields.io/badge/%F0%9F%A4%97%20Hugging%20Face-Models-orange?style=for-the-badge)](https://huggingface.co/)
</div>

<br />

## 🌟 Overview

E-commerce platforms receive thousands of fashion product images daily. Manually categorizing these products is time-consuming, expensive, and prone to inconsistency. 

**Smart Fashion Classifier** solves this by automatically predicting the fashion article type from a product image using a state-of-the-art vision model. Whether it's a t-shirt, blazer, or suspenders, the AI extracts visual features and classifies the image instantly with top-5 confidence scores.

---

## 🚀 Features

- **🧠 Advanced AI Classification:** Classifies images into **141 distinct fashion article types**.
- **⚡ Real-Time Predictions:** Instant inference providing the **Top 5 most likely categories** with confidence percentages.
- **🎨 Modern UI/UX:** A beautiful, responsive React frontend with drag-and-drop and **clipboard paste** capabilities.
- **🔌 RESTful API:** A fast, robust backend powered by FastAPI that seamlessly handles image processing and model inference.
- **🔒 Privacy First:** All inference runs **locally** on your machine. No images are sent to external third-party APIs.

---

## 🛠️ Technology Stack

| Component | Technologies Used |
| :--- | :--- |
| **Frontend** | React, TypeScript, Tailwind CSS, Lucide Icons, Vite |
| **Backend** | Python, FastAPI, Uvicorn |
| **AI / ML** | PyTorch, Hugging Face `transformers` (`AutoImageProcessor`, `AutoModelForImageClassification`), PIL |

---

## 📊 Dataset & Pretrained Model

This project is built upon high-quality open-source datasets and models:

### 📸 The Dataset
**[Fashion Product Images Dataset (Kaggle)](https://www.kaggle.com/datasets/paramaggarwal/fashion-product-images-dataset)**  
The classification targets and evaluation metrics are based on this comprehensive dataset, containing approximately 44,000 product records with rich metadata (gender, master category, subcategory, article type, color, season, etc.). 

### 🤖 The Model
**[prithivMLmods/Fashion-Product-articleType (Hugging Face)](https://huggingface.co/prithivMLmods/Fashion-Product-articleType?utm_source=chatgpt.com)**  
The application utilizes a fine-tuned version of the **SigLIP** (Sigmoid Loss for Language Image Pre-Training) vision architecture. It has been specifically trained to recognize the 141 article types present in the dataset. 

*Note: The application is optimized for standard e-commerce catalog photos (clothing items isolated on bright/white backgrounds). Testing the model on complex real-world photos or selfies with dark/cluttered backgrounds may result in out-of-distribution (OOD) predictions.*

---

## ⚙️ How It Works (Architecture)

1. **Upload / Paste:** The user drops or pastes an image into the React frontend.
2. **API Request:** The image is sent to the FastAPI backend via a `multipart/form-data` POST request.
3. **Preprocessing:** The image is decoded into RGB bytes and passed to the Hugging Face `AutoImageProcessor`.
4. **Inference:** The tensor is fed into the local `AutoModelForImageClassification` (SigLIP architecture).
5. **Softmax & Top-K:** The raw logits are converted into probabilities using Softmax, and the Top-5 predictions are extracted.
6. **Result:** The JSON response is sent back and elegantly displayed on the UI.

---

## 💻 Setup & Installation

### 1. Backend Setup (Windows & Linux)

The backend requires Python 3.8+ and runs the FastAPI server.

```bash
# Navigate to the backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Linux/macOS:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
python -m uvicorn main:app --reload
```
*The backend will be available at `http://localhost:8000`*

### 2. Frontend Setup

The frontend requires Node.js (v16+).

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```
*The frontend will be available at `http://localhost:5173`*

---

## 🌐 API Reference

### `GET /health`
Returns the status of the backend, the active model, and the hardware device.

### `GET /categories`
Returns all 141 supported fashion article type categories dynamically loaded from the model's configuration.

### `POST /predict`
Submit an image file to receive the top 5 predicted article types.
- **Content-Type:** `multipart/form-data`
- **Body:** `file` (The image file)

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
        {
            "category": "Shirts",
            "display_name": "Shirts",
            "confidence": 2.10
        }
    ]
}
```

---

<div align="center">
  <p>Built for the Neural Networks and Deep Learning (NNDL) Mini Project.</p>
</div>
