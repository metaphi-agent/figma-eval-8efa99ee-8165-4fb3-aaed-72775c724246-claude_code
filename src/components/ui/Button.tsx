import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = 'px-9 py-5 rounded-[14px] text-xl leading-7 font-normal transition-all duration-150 cursor-pointer';

  const variants = {
    primary: 'bg-dark text-white hover:bg-black',
    secondary: 'bg-transparent border border-dark text-dark hover:bg-dark hover:text-white',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
