import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export function Input({ label, error, id, className = '', ...props }: InputProps) {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="w-full group">
            <label
                htmlFor={inputId}
                className="block text-xs font-semibold uppercase tracking-wider text-primary-600 mb-2 transition-colors group-focus-within:text-primary-800"
            >
                {label}
                {props.required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            <div className="relative">
                <input
                    id={inputId}
                    className={`
            w-full px-4 py-3.5
            bg-white border text-base
            rounded-none
            text-primary-900 
            placeholder:text-primary-300
            transition-all duration-200
            disabled:bg-primary-50 disabled:text-primary-400 disabled:cursor-not-allowed
            ${error
                            ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                            : 'border-primary-200 hover:border-primary-300 focus:border-primary-800 focus:bg-primary-50/10' // Solid dark border on focus for clean look
                        }
            ${className}
          `}
                    {...props}
                />
                {/* Active Indicator Line (Optional sleek detail) */}
                {!error && (
                    <div className="absolute bottom-0 left-0 h-0.5 bg-primary-800 transition-all duration-300 ease-out w-0 group-focus-within:w-full opacity-0 group-focus-within:opacity-100" />
                )}
            </div>

            {error && (
                <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1 animate-in slide-in-from-top-1 fade-in duration-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {error}
                </p>
            )}
        </div>
    );
}
