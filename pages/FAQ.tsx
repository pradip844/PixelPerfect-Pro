import React from 'react';
import { FAQItem } from '../types';

const faqs: FAQItem[] = [
  {
    question: "Is this service free?",
    answer: "Currently, we offer a free version that allows standard resolution downloads. We may introduce premium features for bulk processing or 4K output in the future."
  },
  {
    question: "What file formats do you support?",
    answer: "We support JPEG, PNG, and WEBP formats. We recommend uploading the highest resolution version of your photo possible for best results."
  },
  {
    question: "Do you store my photos?",
    answer: "No. Your privacy is paramount. Images are processed in real-time and are not permanently stored on our servers. Once you close the tab, the data is gone."
  },
  {
    question: "Can it restore severely damaged photos?",
    answer: "Our AI is very powerful and can fix rips, tears, and missing pieces. However, if a face is completely obliterated with no reference, the AI might hallucinate details. It works best when major features are still visible."
  },
  {
    question: "How accurate is the colorization?",
    answer: "The colorization is based on AI prediction. While often highly accurate and realistic, it is an interpretation of what the colors might have been, not a historical guarantee."
  }
];

export const FAQ: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-4">Everything you need to know about our restoration tool.</p>
      </div>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 transition-colors">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{faq.question}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};