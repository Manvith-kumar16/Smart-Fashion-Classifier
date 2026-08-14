import { useEffect, useState } from 'react';
import { UploadCard } from './components/UploadCard';
import { ResultCard } from './components/ResultCard';
import { checkHealth, predictImage, getCategories } from './services/api';
import type { PredictionResponse } from './services/api';
import { Brain, ArrowRight, Info, ServerCrash, Sparkles, Search } from 'lucide-react';

function App() {
  const [modelLoaded, setModelLoaded] = useState<boolean | null>(null);
  const [backendReady, setBackendReady] = useState<boolean>(true);
  const [modelName, setModelName] = useState<string>('Fashion-Product-articleType');
  const [numClasses, setNumClasses] = useState<number>(141);
  const [categories, setCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const verifyHealth = async () => {
      const health = await checkHealth();
      if (health.status === 'error') {
        setBackendReady(false);
      } else {
        setBackendReady(true);
        setModelLoaded(health.model_loaded);
        if (health.model) setModelName(health.model);
        if (health.num_classes) setNumClasses(health.num_classes);
        
        // Fetch categories if backend is ready
        const cats = await getCategories();
        if (cats.categories.length > 0) {
          setCategories(cats.categories);
        }
      }
    };
    verifyHealth();
  }, []);

  const handleImageSelected = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const prediction = await predictImage(selectedFile);
      if (prediction.success) {
        setResult(prediction);
      } else {
        setError("Analysis failed. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || "AI service is currently unavailable. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCategories = categories.filter(c => 
    c.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-50">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-pink/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-slate-200/50 bg-white/50 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-pink to-brand-purple flex items-center justify-center text-white shadow-lg shadow-brand-pink/20">
            <Brain size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">
            Smart Fashion Classifier
          </span>
        </div>
        
        {/* Status indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border border-slate-200">
          <div className={`w-2 h-2 rounded-full ${(!backendReady || !modelLoaded) ? 'bg-red-500' : 'bg-emerald-500'}`} />
          <span className="text-xs font-medium text-slate-600 hidden sm:inline-block">
            {modelLoaded ? 'AI Model Ready' : 'AI Model Offline'}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-in slide-in-from-bottom-4 fade-in duration-700">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            Smart Fashion Classifier <br/>
            <span className="text-gradient">AI-Powered Fashion Product Recognition</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Upload a fashion product image and let AI identify its article type instantly.
          </p>
        </div>

        {/* Status Banners */}
        {!backendReady && (
          <div className="max-w-xl mx-auto w-full mb-8 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3">
            <ServerCrash className="text-red-500 shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-bold text-red-800">Backend unavailable</h3>
              <p className="text-sm text-red-600 mt-1">AI service is currently unavailable. Please start the backend server.</p>
            </div>
          </div>
        )}

        {backendReady && modelLoaded === false && (
          <div className="max-w-xl mx-auto w-full mb-8 p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-3">
            <Info className="text-amber-500 shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-bold text-amber-800">AI Model Not Loaded</h3>
              <p className="text-sm text-amber-700 mt-1">
                Please place the {modelName} model files <br />
                inside: <code className="bg-amber-100 px-1 rounded">backend/model/</code>
              </p>
            </div>
          </div>
        )}

        {/* Upload & Action */}
        <div className="w-full flex flex-col items-center">
          <UploadCard onImageSelected={handleImageSelected} isLoading={isLoading} />
          
          {selectedFile && !result && !isLoading && (
            <div className="mt-8 animate-in zoom-in-95 fade-in duration-300">
              <button
                onClick={handleAnalyze}
                disabled={!modelLoaded}
                className={`group relative flex items-center justify-center gap-2 px-8 py-4 text-white text-lg font-bold rounded-full overflow-hidden transition-all shadow-lg hover:shadow-xl
                  ${modelLoaded 
                    ? 'bg-slate-900 hover:bg-slate-800 hover:-translate-y-1' 
                    : 'bg-slate-400 cursor-not-allowed'
                  }
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-pink via-brand-purple to-brand-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles size={20} /> Analyze Fashion
                </span>
              </button>
            </div>
          )}

          {error && (
            <div className="mt-6 max-w-xl text-center px-4 py-3 bg-red-50 text-red-600 rounded-xl border border-red-100">
              {error}
            </div>
          )}
        </div>

        {/* Results */}
        {result && <ResultCard result={result} />}

        {/* Supported Categories Section */}
        {categories.length > 0 && (
          <div className="mt-32 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Supported Categories
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  Our AI is trained to recognize {categories.length} distinct fashion article types.
                </p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-slate-200 rounded-full focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple text-sm w-full md:w-64"
                />
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm max-h-96 overflow-y-auto custom-scrollbar">
              {filteredCategories.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {filteredCategories.map((cat, idx) => (
                    <div key={idx} className="px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm text-slate-700 font-medium capitalize">
                      {cat.replace(/_/g, ' ')}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-slate-500">
                  No categories found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        )}

        {/* How it works section */}
        <div className="mt-32 max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-12">
            How Smart Fashion AI Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Upload', desc: 'Upload a fashion product image.', colorClass: 'from-cyan-400 to-blue-500' },
              { num: '02', title: 'Analyze', desc: 'The pretrained deep learning model extracts visual features.', colorClass: 'from-purple-400 to-pink-500' },
              { num: '03', title: 'Classify', desc: 'The model predicts the most likely fashion article type.', colorClass: 'from-orange-400 to-rose-400' },
              { num: '04', title: 'Result', desc: 'Get the predicted category and confidence instantly.', colorClass: 'from-emerald-400 to-teal-500' },
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className={`text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-br transition-all duration-300 ${step.colorClass} opacity-60 group-hover:opacity-100 group-hover:scale-110 origin-left`}>
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                {i < 3 && (
                  <ArrowRight className="absolute top-1/2 -right-4 hidden md:block text-slate-200" size={24} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* About Project */}
        <div className="mt-20 max-w-5xl mx-auto bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Project</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Smart Fashion Classifier is a Neural Networks and Deep Learning mini project that demonstrates how a pretrained deep learning vision model can be used for automatic fashion product classification.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Dataset</p>
              <p className="font-semibold text-slate-800">Fashion Product Images Dataset</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Classification Target</p>
              <p className="font-semibold text-slate-800">articleType</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Classes</p>
              <p className="font-semibold text-slate-800">{numClasses}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Model</p>
              <p className="font-semibold text-slate-800 truncate" title={modelName}>{modelName}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Architecture</p>
              <p className="font-semibold text-slate-800">SigLIP-based image classification</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Technique</p>
              <p className="font-semibold text-brand-pink">Transfer Learning</p>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full py-8 mt-20 border-t border-slate-200 bg-white z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-bold text-slate-900 flex items-center gap-2">
              <Brain size={18} className="text-brand-purple" /> Smart Fashion Classifier
            </span>
            <span className="text-slate-500 text-sm mt-1 text-center md:text-left">
              Neural Networks & Deep Learning Mini Project
            </span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">React</span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">FastAPI</span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">PyTorch</span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">Transformers</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
