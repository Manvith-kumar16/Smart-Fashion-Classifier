# 👔 Smart Fashion Classifier

![Status](https://img.shields.io/badge/Status-Active-brightgreen) ![Backend](https://img.shields.io/badge/Backend-FastAPI-blue) ![Frontend](https://img.shields.io/badge/Frontend-React%20%7C%20Vite-blueviolet)

Welcome to the **Smart Fashion Classifier**! This is a full-stack AI application designed to classify fashion images into specific apparel categories with high accuracy. The project combines a modern React frontend with a powerful FastAPI backend, utilizing a custom-trained deep learning model on top of a powerful vision-language backbone.

---

## 🧠 Model Architecture

This project leverages a two-part model architecture for optimal performance and transfer learning:

### 1. Pretrained Backbone (OpenCLIP)
We use a state-of-the-art pretrained vision-language model as our feature extractor:
- **Model Name:** `hf-hub:HopitAI/moda-fashion-deepfashion2`
- **Framework:** OpenCLIP
- **Purpose:** Extracts rich, high-level feature embeddings from input images. Because it is pre-trained on fashion imagery, it provides an excellent foundation.

### 2. Custom Trained Model (Classification Head)
On top of the frozen backbone, a custom classification head is trained specifically to output probabilities for our target categories.
- **Components:** A custom neural network containing Linear layers with Dropout and ReLU activations.
- **Files Required for Inference:**
  - `backend/model/smart_fashion_classifier.pth`: The trained checkpoint containing the neural network weights.
  - `backend/model/classes.npy`: A numpy array containing the class names in the correct index order.
- **Workflow:** The backend automatically loads the OpenCLIP backbone and attaches this custom head during server initialization.

---

## 📊 Dataset

The model takes advantage of the **DeepFashion2** dataset context (via the MODA fashion backbone). DeepFashion2 is a comprehensive fashion dataset with rich annotations, making it ideal for detecting, segmenting, and classifying complex clothing apparel. The custom head is fine-tuned to map the extracted features precisely to our predefined fashion categories.

---

## 🚀 Getting Started

Follow the instructions below to start the application locally. You will need to start both the backend API server and the frontend development server.

### 📂 1. Setting up the Backend
The backend serves the FastAPI application and handles the actual image inference.

#### For Linux / macOS:
```bash
cd backend
# Create and activate virtual environment (if not already done)
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server (runs on http://localhost:8000)
uvicorn main:app --reload
```

#### For Windows:
```cmd
cd backend
:: Create and activate virtual environment
python -m venv venv
.\venv\Scripts\activate

:: Install dependencies
pip install -r requirements.txt

:: Start the server (runs on http://localhost:8000)
uvicorn main:app --reload
```

### 💻 2. Setting up the Frontend
The frontend is a fast Vite + React application. Open a **new terminal window** and run the following:

#### For Linux / macOS / Windows:
```bash
cd frontend

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```
Navigate to the local URL provided by Vite (usually `http://localhost:5173`) in your browser to interact with the web app!

---

## 📁 Project Structure

- `frontend/`: The React + TypeScript + Vite user interface.
- `backend/`: The FastAPI Python application.
  - `main.py`: Entry point for the FastAPI API.
  - `predictor.py`: Image inference logic and data preprocessing.
  - `model_loader.py`: Handles downloading the OpenCLIP backbone and loading custom checkpoint weights.
  - `model/`: Directory meant for placing your `smart_fashion_classifier.pth` and `classes.npy` files.
- `nn-dl-mini-project.ipynb`: Jupyter notebook used for data exploration, model architecture design, and training.
