# Model Files Directory

Place your trained model files here before starting inference.

You need two files:
1. `smart_fashion_classifier.pth`: The trained model checkpoint containing the custom classification head weights and metadata.
2. `classes.npy`: The numpy array containing the class names in the correct order.

The backend will automatically detect these files on startup.
