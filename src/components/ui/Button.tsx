import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    isLoading?: boolean;
    fullWidth?: boolean;
    children: React.ReactNode;
}

export function Button({
    variant = 'primary',
    isLoading = false,
    fullWidth = true,
    children,
    className = '',
    disabled,
    ...props
}: ButtonProps) {
    const baseStyles = `
    relative overflow-hidden
    inline-flex items-center justify-center gap-2.5
    px-6 py-4 
    font-semibold text-sm uppercase tracking-wide
    transition-all duration-200 ease-out
    disabled:cursor-not-allowed disabled:opacity-60
    border
    active:scale-[0.98]
  `;

    // Clean, flat variants - No shadows, just pure color/border play
    const variants = {
        primary: `
      bg-primary-900 border-primary-900
      text-white
      hover:bg-primary-800 hover:border-primary-800
      disabled:hover:bg-primary-900
    `,
        secondary: `
      bg-primary-100 border-primary-100
      text-primary-900
      hover:bg-primary-200 hover:border-primary-200
    `,
        outline: `
      bg-transparent border-primary-900
      text-primary-900
      hover:bg-primary-50
    `,
        ghost: `
      bg-transparent border-transparent
      text-primary-600
      hover:text-primary-900 hover:bg-primary-50/50
    `
    };

    return (
        <button
            className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : 'w-auto'} 
        ${className}
      `}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <svg
                    className="animate-spin -ml-1 h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                </svg>
            )}
            {children}
        </button>
    );
}
