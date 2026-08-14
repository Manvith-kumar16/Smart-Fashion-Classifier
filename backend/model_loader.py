import os
import torch
import torch.nn as nn
import open_clip
import numpy as np

# Define paths
MODEL_DIR = os.path.join(os.path.dirname(__file__), "model")
MODEL_PATH = os.path.join(MODEL_DIR, "smart_fashion_classifier.pth")
CLASSES_PATH = os.path.join(MODEL_DIR, "classes.npy")

class ClassificationHead(nn.Module):
    def __init__(self, in_dim, num_classes, hidden_dim=256, dropout=0.3):
        super().__init__()
        self.net = nn.Sequential(
            nn.Dropout(dropout),
            nn.Linear(in_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim, num_classes)
        )

    def forward(self, x):
        return self.net(x)

class ModelManager:
    def __init__(self):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.device_name = torch.cuda.get_device_name(0) if self.device == "cuda" else "CPU"
        
        if self.device == "cuda":
            print(f"Device: CUDA\nGPU: {self.device_name}")
        else:
            print("Device: CPU")
            
        self.backbone = None
        self.preprocess_val = None
        self.classifier_head = None
        self.class_names = None
        self.is_loaded = False

    def load_models(self):
        print(f"Loading OpenCLIP MODA backbone on {self.device}...")
        try:
            # Load the pretrained MODA backbone
            self.backbone, _, self.preprocess_val = open_clip.create_model_and_transforms(
                'hf-hub:HopitAI/moda-fashion-deepfashion2'
            )
            self.backbone = self.backbone.to(self.device)
            self.backbone.eval()
            print("MODA backbone loaded successfully.")

            # Check if custom model files exist
            if not os.path.exists(MODEL_PATH) or not os.path.exists(CLASSES_PATH):
                print(f"Custom model files not found in {MODEL_DIR}.")
                print("Waiting for smart_fashion_classifier.pth and classes.npy")
                self.is_loaded = False
                return

            print("Loading custom classification head...")
            # Load checkpoint
            checkpoint = torch.load(MODEL_PATH, map_location=self.device)
            
            feature_dim = checkpoint["feature_dim"]
            num_classes = checkpoint["num_classes"]
            
            # Initialize classification head
            self.classifier_head = ClassificationHead(
                in_dim=feature_dim, 
                num_classes=num_classes
            )
            
            # Load state dict
            self.classifier_head.load_state_dict(checkpoint["classifier_head_state_dict"])
            self.classifier_head = self.classifier_head.to(self.device)
            self.classifier_head.eval()

            print("Loading class names...")
            self.class_names = np.load(CLASSES_PATH, allow_pickle=True).tolist()
            
            # Optionally check if class_names length matches num_classes
            if len(self.class_names) != num_classes:
                print(f"Warning: classes.npy has {len(self.class_names)} classes but checkpoint specifies {num_classes}.")

            self.is_loaded = True
            print("Full model pipeline loaded successfully!")

        except Exception as e:
            print(f"Error loading models: {e}")
            self.is_loaded = False

model_manager = ModelManager()
