import React from 'react';
import type { PredictionResponse } from '../services/api';
import { CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';

interface ResultCardProps {
  result: PredictionResponse;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const primary = result.prediction;
  const isHighConfidence = primary.confidence >= 80;

  return (
    <div className="w-full max-w-xl mx-auto mt-8 animate-in slide-in-from-bottom-8 fade-in duration-700">
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Sparkles className="text-brand-purple" size={24} />
          <h2 className="text-xl font-bold tracking-tight text-slate-800">
            AI Analysis Complete
          </h2>
        </div>

        <div className="mb-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Predicted Category
          </p>
          <div className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            {primary.display_name}
          </div>

          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Confidence
          </p>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-pink to-brand-purple rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${primary.confidence}%` }}
              />
            </div>
            <span className="text-lg font-bold text-slate-700 min-w-[3rem]">
              {primary.confidence.toFixed(1)}%
            </span>
          </div>
          
          <div className={`flex items-center gap-2 text-sm font-medium ${isHighConfidence ? 'text-green-600' : 'text-amber-600'}`}>
            {isHighConfidence ? (
              <><CheckCircle2 size={16} /> High Confidence</>
            ) : (
              <><AlertCircle size={16} /> Moderate Confidence</>
            )}
          </div>
        </div>

        {result.top_predictions && result.top_predictions.length > 1 && (
          <div className="border-t border-slate-100 pt-6 mt-6">
            <h3 className="text-sm font-bold text-slate-800 mb-4">Top Predictions</h3>
            <div className="space-y-3">
              {result.top_predictions.slice(1).map((pred, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">{pred.display_name}</span>
                  <div className="flex items-center gap-3 w-1/2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-slate-400 rounded-full"
                        style={{ width: `${pred.confidence}%` }}
                      />
                    </div>
                    <span className="text-slate-500 font-medium w-10 text-right">
                      {pred.confidence.toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 p-4 bg-gradient-to-br from-brand-pink/5 to-brand-purple/5 rounded-xl border border-brand-purple/10">
          <p className="text-sm text-slate-600 leading-relaxed">
            <span className="font-bold text-slate-800">AI Insight: </span> 
            The MODA deep learning model identifies this image as a <span className="font-semibold text-brand-purple">{primary.display_name}</span> with {primary.confidence.toFixed(1)}% confidence based on extracted visual features.
          </p>
        </div>
      </div>
    </div>
  );
};
