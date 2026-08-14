import React, { useCallback, useState, useEffect } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';

interface UploadCardProps {
  onImageSelected: (file: File) => void;
  isLoading: boolean;
}

export const UploadCard: React.FC<UploadCardProps> = ({ onImageSelected, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const validateAndProcessFile = useCallback((file: File) => {
    setError(null);
    
    // Check file type
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a JPG, JPEG, PNG, or WEBP image.");
      return;
    }

    // Check file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    // Create preview
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    onImageSelected(file);
  }, [onImageSelected]);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (isLoading) return;
      
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            validateAndProcessFile(file);
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isLoading, validateAndProcessFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    setError(null);
    // Reset file input by not doing anything since we don't keep its ref,
    // but we can trigger a state update in parent if needed, 
    // for now we just clear local state and assume parent handles removal separately if needed.
  };

  if (preview) {
    return (
      <div className="relative w-full max-w-xl mx-auto p-4 rounded-2xl glass-card overflow-hidden group">
        <button 
          onClick={clearImage}
          className="absolute top-6 right-6 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-sm transition-all"
          disabled={isLoading}
        >
          <X size={20} />
        </button>
        <div className="relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center">
          <img 
            src={preview} 
            alt="Upload preview" 
            className={`w-full h-full object-cover transition-all duration-700 ${isLoading ? 'scale-105 blur-sm' : ''}`}
          />
          {isLoading && (
            <div className="absolute inset-0 bg-white/40 flex flex-col items-center justify-center backdrop-blur-[2px]">
              <div className="w-12 h-12 border-4 border-brand-pink border-t-transparent rounded-full animate-spin mb-4"></div>
              <div className="text-slate-800 font-semibold px-4 py-2 bg-white/80 rounded-full shadow-sm animate-pulse">
                Analyzing fashion...
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      <label 
        className={`relative flex flex-col items-center justify-center w-full h-80 rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden
          ${isDragging 
            ? 'border-brand-pink bg-brand-pink/5 scale-[1.02] shadow-xl shadow-brand-pink/10' 
            : 'border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400 hover:shadow-lg'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
        
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-6 relative z-10">
          <div className="w-20 h-20 mb-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:scale-110 transition-transform duration-300">
            <UploadCloud size={40} className={isDragging ? 'text-brand-pink animate-bounce' : ''} />
          </div>
          <p className="mb-3 text-xl font-semibold text-slate-700">
            Drop or paste your fashion image here
          </p>
          <p className="mb-6 text-sm text-slate-500 font-medium">
            or click to browse from your device
          </p>
          <div className="flex items-center gap-2 text-xs font-medium px-4 py-2 bg-slate-100 text-slate-500 rounded-full">
            <ImageIcon size={14} />
            <span>JPG • PNG • JPEG • WEBP • Max 10MB</span>
          </div>
        </div>
        <input 
          type="file" 
          className="hidden" 
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          onChange={handleChange}
          disabled={isLoading}
        />
      </label>
      
      {error && (
        <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <X size={16} />
          {error}
        </div>
      )}
    </div>
  );
};
