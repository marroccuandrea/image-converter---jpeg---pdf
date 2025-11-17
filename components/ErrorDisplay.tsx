
import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorDisplayProps {
    message: string | null;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
    if (!message) return null;

    return (
        <div className="flex items-center p-3 text-sm text-red-300 bg-red-900/50 border border-red-800 rounded-lg" role="alert">
            <AlertCircle className="flex-shrink-0 inline w-5 h-5 mr-3" />
            <span className="font-medium">{message}</span>
        </div>
    );
};
