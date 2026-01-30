import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'px-[35px] py-5 rounded-[14px] font-normal text-xl transition-colors duration-150';

  const variantStyles = {
    primary: 'bg-[#191A23] text-white hover:bg-[#2a2b35]',
    secondary: 'bg-transparent border border-[#191A23] text-[#191A23] hover:bg-[#F3F3F3]'
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
