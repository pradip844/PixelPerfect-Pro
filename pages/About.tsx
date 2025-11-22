import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">About Us</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300">Preserving history, one pixel at a time.</p>
      </div>

      <div className="prose prose-lg prose-slate dark:prose-invert mx-auto text-slate-600 dark:text-slate-300">
        <p>
          Welcome to <strong>PixelPerfect Pro</strong>. We are passionate about photography and history. 
          We understand how valuable old memories are, and how heartbreaking it can be to see them fade, tear, or degrade over time.
        </p>
        <p>
          Our mission is to make professional-grade photo restoration accessible to everyone. In the past, restoring a photo required hours of manual work by a skilled artist using expensive software. Today, we leverage the incredible power of Generative AI to achieve similar—or often better—results in mere seconds.
        </p>
        
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">How It Works</h3>
        <p>
          Our tool utilizes the Gemini 2.5 Flash/Pro Vision models. These large multimodal models have been trained on millions of images, learning to understand the structure of faces, landscapes, and objects.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Analysis:</strong> The AI first analyzes your uploaded image to identify defects like scratches, dust, noise, and blur.</li>
          <li><strong>Reconstruction:</strong> It intelligently fills in missing information based on surrounding context.</li>
          <li><strong>Colorization:</strong> For black and white photos, the AI predicts the most likely colors for objects based on historical data and object recognition.</li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">Our Commitment</h3>
        <p>
          We are committed to privacy and quality. Your photos are processed ephemerally and are not stored on our servers longer than necessary to process your request.
        </p>
      </div>
    </div>
  );
};