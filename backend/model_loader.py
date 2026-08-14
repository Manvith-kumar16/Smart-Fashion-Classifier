import torch
from pathlib import Path
from transformers import AutoImageProcessor, AutoModelForImageClassification
import json

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model"
CLASS_MAPPING_PATH = MODEL_PATH / "class_mapping.json"

class ModelManager:
    def __init__(self):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.device_name = torch.cuda.get_device_name(0) if self.device.type == "cuda" else "CPU"
        
        self.processor = None
        self.model = None
        self.is_loaded = False
        self.num_classes = 0

    def load_models(self):
        print(f"Loading Fashion-Product-articleType model on {self.device}...")
        
        if not MODEL_PATH.exists():
            print(f"Model directory not found at {MODEL_PATH}.")
            self.is_loaded = False
            return
            
        try:
            self.processor = AutoImageProcessor.from_pretrained(str(MODEL_PATH))
            self.model = AutoModelForImageClassification.from_pretrained(str(MODEL_PATH))
            
            self.model.to(self.device)
            self.model.eval()
            
            # Verify model
            self.num_classes = len(self.model.config.id2label)
            
            # Print verification output as requested
            print("\n==================================================")
            print("SMART FASHION MODEL")
            print("==================================================")
            print("Model:\nFashion-Product-articleType\n")
            print(f"Classes:\n{self.num_classes}\n")
            print("Model loaded:\nTrue\n")
            print(f"Device:\n{self.device_name.upper() if self.device.type == 'cuda' else 'CPU'}")
            print("==================================================\n")
            
            if self.num_classes != 141:
                print(f"WARNING: Expected 141 classes, but found {self.num_classes} classes!")
                
            # Check class mapping json if it exists
            if CLASS_MAPPING_PATH.exists():
                with open(CLASS_MAPPING_PATH, 'r') as f:
                    class_mapping = json.load(f)
                    if len(class_mapping) != self.num_classes:
                        print(f"WARNING: class_mapping.json has {len(class_mapping)} classes, which differs from model config ({self.num_classes})")
            
            self.is_loaded = True

        except Exception as e:
            print(f"Error loading models: {e}")
            self.is_loaded = False

model_manager = ModelManager()
