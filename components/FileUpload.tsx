
import React, { useRef, useState, useCallback } from 'react';
import { FileUp, X, File as FileIcon } from 'lucide-react';

interface FileUploadProps {
    onFileChange: (file: File | null) => void;
    file: File | null;
    accept: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, file, accept }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileChange(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileChange(e.target.files[0]);
        }
    };
    
    const clearFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        onFileChange(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const baseClasses = "relative flex flex-col items-center justify-center w-full h-48 border-2 border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-800 hover:bg-slate-700 transition-colors duration-300";
    const draggingClasses = "border-sky-500 bg-slate-700";

    if (file) {
        return (
            <div className="relative flex items-center justify-between w-full p-4 border-2 border-slate-600 rounded-lg bg-slate-800">
                <div className="flex items-center space-x-3 overflow-hidden">
                    <FileIcon className="h-6 w-6 text-sky-400 flex-shrink-0" />
                    <span className="text-slate-300 truncate font-medium">{file.name}</span>
                </div>
                <button
                    onClick={clearFile}
                    className="p-1 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
                    aria-label="Remove file"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>
        );
    }
    
    return (
        <div
            className={`${baseClasses} ${isDragging ? draggingClasses : ''}`}
            onClick={() => inputRef.current?.click()}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-400">
                <FileUp className="w-10 h-10 mb-3" />
                <p className="mb-2 text-sm"><span className="font-semibold text-sky-400">Click to upload</span> or drag and drop</p>
                <p className="text-xs">Accepts: {accept.toUpperCase()}</p>
            </div>
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept={accept}
                onChange={handleFileSelect}
            />
        </div>
    );
};
