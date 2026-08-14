import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface HealthStatus {
  status: string;
  model_loaded: boolean;
  model?: string;
  num_classes?: number;
  device?: string;
}

export interface Prediction {
  category: string;
  display_name: string;
  confidence: number;
}

export interface PredictionResponse {
  success: boolean;
  prediction: Prediction;
  top_predictions: Prediction[];
}

export interface CategoriesResponse {
  count: number;
  categories: string[];
}

export const checkHealth = async (): Promise<HealthStatus> => {
  try {
    const response = await axios.get<HealthStatus>(`${API_URL}/health`);
    return response.data;
  } catch (error) {
    console.error("Health check failed", error);
    return { status: 'error', model_loaded: false };
  }
};

export const predictImage = async (file: File): Promise<PredictionResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post<PredictionResponse>(`${API_URL}/predict`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const getCategories = async (): Promise<CategoriesResponse> => {
  try {
    const response = await axios.get<CategoriesResponse>(`${API_URL}/categories`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch categories", error);
    return { count: 0, categories: [] };
  }
};
