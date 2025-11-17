
import React from 'react';
import { Spinner } from './Spinner';

interface ActionButtonProps {
    onClick: () => void;
    disabled: boolean;
    isConverting: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, disabled, isConverting }) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className="w-full md:w-auto flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-sky-600 border border-transparent rounded-md shadow-sm hover:bg-sky-700 disabled:bg-slate-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-slate-900 transition-all duration-300"
        >
            {isConverting ? (
                <>
                    <Spinner />
                    <span className="ml-2">Converting...</span>
                </>
            ) : (
                'Convert File'
            )}
        </button>
    );
};
