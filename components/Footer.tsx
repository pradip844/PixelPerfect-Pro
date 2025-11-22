import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 dark:bg-black text-white mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="font-bold text-xl tracking-tight text-white">PixelPerfect<span className="text-primary-400">Pro</span></span>
            <p className="mt-4 text-slate-400 text-sm">
              Bring your memories back to life with our advanced AI restoration and colorization studio.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Services</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/tool" className="text-slate-400 hover:text-white transition-colors">Photo Restoration</Link></li>
              <li><Link to="/tool" className="text-slate-400 hover:text-white transition-colors">Colorization</Link></li>
              <li><Link to="/tool" className="text-slate-400 hover:text-white transition-colors">Enhancement</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/privacy" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-slate-400 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Connect</h3>
             <div className="mt-4 flex space-x-6">
                <a href="#" className="text-slate-400 hover:text-white">
                  <span className="sr-only">Facebook</span>
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-white">
                  <span className="sr-only">Twitter</span>
                  <Twitter className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-white">
                  <span className="sr-only">GitHub</span>
                  <Github className="h-6 w-6" />
                </a>
             </div>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-slate-400">&copy; {new Date().getFullYear()} PixelPerfect Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};