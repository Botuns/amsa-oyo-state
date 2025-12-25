import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    error?: string;
    options: { value: string; label: string }[];
}

export function Select({ label, error, id, options, className = '', ...props }: SelectProps) {
    const selectId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="w-full group">
            <label
                htmlFor={selectId}
                className="block text-xs font-semibold uppercase tracking-wider text-primary-600 mb-2 transition-colors group-focus-within:text-primary-800"
            >
                {label}
                {props.required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            <div className="relative">
                <select
                    id={selectId}
                    className={`
            w-full px-4 py-3.5
            bg-white border text-base
            rounded-none
            text-primary-900 
            focus:outline-none
            transition-all duration-200
            appearance-none
            disabled:bg-primary-50 disabled:cursor-not-allowed
            ${error
                            ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                            : 'border-primary-200 hover:border-primary-300 focus:border-primary-800 focus:bg-primary-50/10'
                        }
            ${className}
          `}
                    {...props}
                >
                    <option value="">Select option</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                {/* Custom Arrow Icon */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary-500 transition-colors group-hover:text-primary-700 group-focus-within:text-primary-900">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                    </svg>
                </div>

                {/* Active Indicator */}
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
