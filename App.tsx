
import React from 'react';
import { ConverterPanel } from './components/ConverterPanel';
import { GithubIcon } from './components/Icons';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col items-center justify-center p-4">
      <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-slate-200">Image Converter</h1>
        <a href="https://github.com/marroccuandrea/image-converter---jpeg---pdf" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
          <GithubIcon className="w-6 h-6" />
        </a>
      </header>
      
      <main className="w-full max-w-2xl">
        <h2 className="text-center uppercase py-4 font-semibold text-lg md:text-xl text-slate-200">Carica un file PDF o JPEG</h2>
        <ConverterPanel />
      </main>

      <footer className="text-center p-4 mt-8 text-slate-500 text-sm">
        <p>Powered by React, Tailwind CSS, jsPDF, and pdf.js</p>
      </footer>
    </div>
  );
}

export default App;
