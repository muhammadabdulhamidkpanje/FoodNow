import type { ReactNode, HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'secondary';
  className?: string;
}

function Card({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}: CardProps) {
  const variantClasses = {
    default: "bg-white rounded-lg hover:shadow transition",
    primary: "bg-blue-500 text-white shadow-lg rounded-lg p-6",
    secondary: "bg-gray-200 text-gray-800 shadow-sm rounded-lg p-6"
  } as const;

  return (
    <div 
      className={`${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;