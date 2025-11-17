import React, { useState, useCallback } from 'react';
import { jsPDF } from 'jspdf';
import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';
import { ConversionMode, ConvertedFile } from '../types';
import { FileUpload } from './FileUpload';
import { ModeSelector } from './ModeSelector';
import { ActionButton } from './ActionButton';
import { DownloadLink } from './DownloadLink';
import { ErrorDisplay } from './ErrorDisplay';

// Set worker source for pdf.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://aistudiocdn.com/pdfjs-dist@5.4.394/build/pdf.worker.min.mjs`;

export const ConverterPanel: React.FC = () => {
    const [mode, setMode] = useState<ConversionMode>(ConversionMode.JPEG_TO_PDF);
    const [file, setFile] = useState<File | null>(null);
    const [convertedFile, setConvertedFile] = useState<ConvertedFile | null>(null);
    const [isConverting, setIsConverting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const resetState = useCallback(() => {
        setFile(null);
        setConvertedFile(null);
        setError(null);
        setIsConverting(false);
    }, []);

    const handleModeChange = (newMode: ConversionMode) => {
        setMode(newMode);
        resetState();
    };

    const handleFileChange = (selectedFile: File | null) => {
        if (selectedFile) {
            const allowedTypes = mode === ConversionMode.JPEG_TO_PDF
                ? ['image/jpeg', 'image/jpg']
                : ['application/pdf'];
            if (!allowedTypes.includes(selectedFile.type)) {
                setError(`Invalid file type. Please select a ${mode === ConversionMode.JPEG_TO_PDF ? 'JPEG' : 'PDF'} file.`);
                setFile(null);
                return;
            }
        }
        setFile(selectedFile);
        setConvertedFile(null);
        setError(null);
    };

    const convertJpegToPdf = useCallback(async () => {
        if (!file) return;

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
            const imgData = e.target?.result as string;
            if (imgData) {
                const img = new Image();
                img.src = imgData;
                img.onload = () => {
                    const pdf = new jsPDF({
                        orientation: img.width > img.height ? 'landscape' : 'portrait',
                        unit: 'px',
                        format: [img.width, img.height]
                    });
                    pdf.addImage(imgData, 'JPEG', 0, 0, img.width, img.height);
                    const pdfBlob = pdf.output('blob');
                    const url = URL.createObjectURL(pdfBlob);
                    setConvertedFile({ url, filename: `${file.name.split('.')[0]}.pdf` });
                };
            }
        };
    }, [file]);

    const convertPdfToJpeg = useCallback(async () => {
        if (!file) return;

        const reader = new FileReader();
        reader.readAsArrayBuffer(file);
        reader.onload = async (e) => {
            const pdfData = e.target?.result as ArrayBuffer;
            if (pdfData) {
                try {
                    const loadingTask = pdfjsLib.getDocument({ data: pdfData });
                    const pdf = await loadingTask.promise;
                    // We'll convert only the first page.
                    const page = await pdf.getPage(1);
                    const scale = 2.0;
                    const viewport = page.getViewport({ scale });

                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;

                    if (!context) {
                        throw new Error('Could not get canvas context');
                    }

                    const renderContext = {
                        canvasContext: context,
                        viewport: viewport
                    };
                    await page.render(renderContext).promise;
                    
                    const url = canvas.toDataURL('image/jpeg', 0.9);
                    setConvertedFile({ url, filename: `${file.name.split('.')[0]}.jpeg` });

                } catch (err: any) {
                    setError(`Failed to process PDF: ${err.message}`);
                    setConvertedFile(null);
                }
            }
        };
    }, [file]);

    const handleConvert = async () => {
        if (!file) {
            setError('Please select a file first.');
            return;
        }

        setIsConverting(true);
        setError(null);
        setConvertedFile(null);

        try {
            if (mode === ConversionMode.JPEG_TO_PDF) {
                await convertJpegToPdf();
            } else {
                await convertPdfToJpeg();
            }
        } catch (err) {
            setError('An unexpected error occurred during conversion.');
            console.error(err);
        } finally {
            setIsConverting(false);
        }
    };
    
    return (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 transform transition-all duration-300">
            <ModeSelector currentMode={mode} onModeChange={handleModeChange} />
            
            <div className="space-y-4">
                <FileUpload
                    onFileChange={handleFileChange}
                    file={file}
                    accept={mode === ConversionMode.JPEG_TO_PDF ? '.jpg, .jpeg' : '.pdf'}
                />
                <ErrorDisplay message={error} />
            </div>

            <div className="flex flex-col items-center space-y-4">
                <ActionButton
                    onClick={handleConvert}
                    disabled={!file || isConverting}
                    isConverting={isConverting}
                />
                {convertedFile && <DownloadLink file={convertedFile} />}
            </div>
        </div>
    );
};