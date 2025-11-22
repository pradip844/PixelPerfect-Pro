import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Image as ImageIcon, ShieldCheck } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="text-center space-y-8 pt-12">
        <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-primary-600 bg-primary-50 dark:bg-primary-900/30 dark:text-primary-400 border border-primary-100 dark:border-primary-800 mb-4">
          <Sparkles className="w-4 h-4 mr-2" />
          <span>PixelPerfect Pro v1.0</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Photo Restoration <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">Studio</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
          Instantly remove scratches, enhance details, and colorize black & white photos using the power of PixelPerfect AI technology.
        </p>
        <div className="flex justify-center gap-4">
          <Link 
            to="/tool" 
            className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all transform hover:scale-105"
          >
            Start Restoring
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
          </Link>
          <Link 
            to="/about" 
            className="inline-flex items-center px-8 py-4 border border-slate-200 dark:border-slate-700 text-lg font-medium rounded-xl text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200 transition-all"
          >
            Learn More
          </Link>
        </div>
        
        {/* Placeholder for Visual Demo */}
        <div className="mt-12 relative max-w-4xl mx-auto">
           <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-purple-400 opacity-20 blur-3xl rounded-full"></div>
           <img 
            src="https://picsum.photos/1200/600?grayscale" 
            alt="Restoration Demo" 
            className="relative rounded-2xl shadow-2xl border-4 border-white dark:border-slate-800 object-cover w-full h-64 md:h-96"
           />
           <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg text-sm font-semibold text-slate-800 dark:text-slate-200">
             Before / After Preview
           </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Why Choose PixelPerfect?</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Professional grade tools accessible to everyone.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md dark:hover:shadow-slate-700/20 transition-all">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Instant Restoration</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Remove ugly scratches, dust spots, and fold lines in seconds. Our AI fills in missing details intelligently.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md dark:hover:shadow-slate-700/20 transition-all">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
              <ImageIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Smart Colorization</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Turn monochromatic history into vibrant reality. Deep learning algorithms predict accurate colors for every pixel.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md dark:hover:shadow-slate-700/20 transition-all">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Privacy First</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Your photos are processed securely and deleted immediately after you download them. We don't store your memories.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};