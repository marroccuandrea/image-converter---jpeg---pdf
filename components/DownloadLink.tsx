
import React from 'react';
import { Download } from 'lucide-react';
import { ConvertedFile } from '../types';

interface DownloadLinkProps {
    file: ConvertedFile;
}

export const DownloadLink: React.FC<DownloadLinkProps> = ({ file }) => {
    return (
        <div className="w-full p-4 bg-green-900/50 border border-green-700 rounded-lg text-center animate-fade-in">
            <a
                href={file.url}
                download={file.filename}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 text-base font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 focus:ring-offset-slate-800 transition-colors"
            >
                <Download className="w-5 h-5" />
                Download {file.filename}
            </a>
        </div>
    );
};
