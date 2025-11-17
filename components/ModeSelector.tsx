
import React from 'react';
import { ConversionMode } from '../types';
import { ArrowRight } from 'lucide-react';

interface ModeSelectorProps {
    currentMode: ConversionMode;
    onModeChange: (mode: ConversionMode) => void;
}

const ModeButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => {
    const baseClasses = "w-full text-center px-4 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-800";
    const activeClasses = "bg-sky-600 text-white shadow-lg";
    const inactiveClasses = "bg-slate-700 text-slate-300 hover:bg-slate-600";
    
    return (
        <button onClick={onClick} className={`${baseClasses} ${active ? activeClasses : inactiveClasses}`}>
            {children}
        </button>
    );
};


export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
    return (
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900 rounded-xl">
            <ModeButton 
                active={currentMode === ConversionMode.JPEG_TO_PDF}
                onClick={() => onModeChange(ConversionMode.JPEG_TO_PDF)}
            >
                <div className="flex items-center justify-center gap-2">
                    <span>JPEG</span>
                    <ArrowRight className="w-4 h-4" />
                    <span>PDF</span>
                </div>
            </ModeButton>
            <ModeButton
                active={currentMode === ConversionMode.PDF_TO_JPEG}
                onClick={() => onModeChange(ConversionMode.PDF_TO_JPEG)}
            >
                <div className="flex items-center justify-center gap-2">
                    <span>PDF</span>
                    <ArrowRight className="w-4 h-4" />
                    <span>JPEG</span>
                </div>
            </ModeButton>
        </div>
    );
};
