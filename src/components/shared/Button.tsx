import type { ReactNode } from "react";

export const Button: React.FC<{
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}> = ({ children, variant = 'primary', size = 'md', onClick, className = '' }) => {
  const baseClasses = 'font-medium rounded-full transition-all duration-300';
  
  const variantClasses = {
    primary: 'bg-[#FF9D00] hover:bg-[#FF8C00] text-white',
    secondary: 'bg-white hover:bg-gray-50 text-gray-800 border border-gray-200',
    outline: 'border-2 border-gray-800 hover:bg-gray-800 hover:text-white',
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
};
