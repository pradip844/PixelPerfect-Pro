import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, Wand2, AlertCircle, ImageIcon } from 'lucide-react';
import { processImageWithGemini } from '../services/geminiService';
import { ImageState, ProcessingMode } from '../types';

export const Tool: React.FC = () => {
  const [state, setState] = useState<ImageState>({
    original: null,
    processed: null,
    isProcessing: false,
    error: null,
  });
  const [mode, setMode] = useState<ProcessingMode>(ProcessingMode.RESTORE);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setState(prev => ({ ...prev, error: "File size too large. Please upload an image under 10MB." }));
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setState({
          original: reader.result as string,
          processed: null,
          isProcessing: false,
          error: null,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState({
          original: reader.result as string,
          processed: null,
          isProcessing: false,
          error: null,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = async () => {
    if (!state.original) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null }));

    try {
      const result = await processImageWithGemini(state.original, mode);
      setState(prev => ({ ...prev, processed: result, isProcessing: false }));
    } catch (error: any) {
      setState(prev => ({ ...prev, isProcessing: false, error: error.message }));
    }
  };

  const downloadImage = () => {
    if (state.processed) {
      const link = document.createElement('a');
      link.href = state.processed;
      link.download = `restored-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">PixelPerfect Studio</h1>
        <p className="text-slate-500 dark:text-slate-400">Upload your damaged or B&W photos to restore them instantly.</p>
      </div>

      {/* Configuration Panel */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-6 items-center justify-between transition-colors">
         <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-700 rounded-lg w-full md:w-auto overflow-x-auto">
            {[
              { id: ProcessingMode.RESTORE, label: 'Restore Photo' },
              { id: ProcessingMode.COLORIZE, label: 'Colorize Photo' },
              { id: ProcessingMode.BOTH, label: 'Restore + Colorize' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                  mode === m.id 
                  ? 'bg-white dark:bg-slate-600 text-primary-600 dark:text-white shadow-sm' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
         </div>

         <button
            onClick={handleProcess}
            disabled={!state.original || state.isProcessing}
            className={`w-full md:w-auto flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-white transition-all ${
              !state.original || state.isProcessing
              ? 'bg-slate-300 dark:bg-slate-600 cursor-not-allowed'
              : 'bg-primary-600 hover:bg-primary-700 shadow-lg hover:shadow-primary-500/30'
            }`}
         >
           {state.isProcessing ? (
             <>
               <RefreshCw className="animate-spin w-5 h-5 mr-2" />
               Processing...
             </>
           ) : (
             <>
               <Wand2 className="w-5 h-5 mr-2" />
               Generate
             </>
           )}
         </button>
      </div>

      {/* Error Message */}
      {state.error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-700 dark:text-red-400 p-4 rounded-xl flex items-center">
          <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      {/* Main Workspace */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Area */}
        <div 
          className={`relative group border-2 border-dashed rounded-2xl p-8 min-h-[400px] flex flex-col items-center justify-center transition-all ${
            state.original 
              ? 'border-primary-200 dark:border-primary-800 bg-primary-50/10 dark:bg-primary-900/10' 
              : 'border-slate-300 dark:border-slate-600 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          {!state.original ? (
            <div className="text-center space-y-4 pointer-events-none">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto text-slate-400 dark:text-slate-300 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                <Upload className="w-8 h-8" />
              </div>
              <div>
                <p className="text-lg font-medium text-slate-900 dark:text-white">Drag & drop or click to upload</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Supported formats: JPEG, PNG, WEBP (Max 10MB)</p>
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
               <img 
                 src={state.original} 
                 alt="Original" 
                 className="max-w-full max-h-[400px] rounded-lg shadow-md object-contain" 
               />
               <button 
                 onClick={() => setState(prev => ({ ...prev, original: null, processed: null }))}
                 className="absolute top-2 right-2 bg-white/90 dark:bg-slate-800/90 p-2 rounded-full text-slate-700 dark:text-slate-200 hover:text-red-600 dark:hover:text-red-400 shadow-sm transition-colors"
               >
                 <RefreshCw className="w-4 h-4" />
               </button>
            </div>
          )}
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg, image/png, image/webp"
            className={`absolute inset-0 w-full h-full opacity-0 cursor-pointer ${state.original ? 'hidden' : ''}`}
          />
        </div>

        {/* Result Area */}
        <div className="border border-slate-200 dark:border-slate-700 rounded-2xl p-8 min-h-[400px] bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center justify-center relative overflow-hidden">
          {state.isProcessing ? (
             <div className="text-center space-y-4 z-10">
               <div className="relative w-20 h-20 mx-auto">
                 <div className="absolute inset-0 border-4 border-slate-200 dark:border-slate-600 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
               </div>
               <p className="text-slate-600 dark:text-slate-300 font-medium animate-pulse">Enhancing your photo with AI...</p>
               <p className="text-xs text-slate-400 dark:text-slate-500">This may take up to 15 seconds</p>
             </div>
          ) : state.processed ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center space-y-4">
              <div className="relative group">
                 <img 
                  src={state.processed} 
                  alt="Processed" 
                  className="max-w-full max-h-[350px] rounded-lg shadow-lg object-contain" 
                 />
                 <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                   Restored
                 </div>
              </div>
              
              <button
                onClick={downloadImage}
                className="w-full flex items-center justify-center px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Result
              </button>
            </div>
          ) : (
            <div className="text-center text-slate-400 dark:text-slate-500 space-y-2">
              <ImageIcon className="w-16 h-16 mx-auto opacity-20 dark:opacity-10" />
              <p>Processed image will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};