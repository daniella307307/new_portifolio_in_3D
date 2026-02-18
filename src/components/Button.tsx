import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  ...props
}) => {
  // Tailwind classes based on variant
  const variantClasses = {
    primary: "bg-[#561C24] hover:bg-[#6D2932] text-white",
    secondary: "bg-[#C7B7A3] hover:bg-[#E8D8C4] text-gray-800",
    danger: "bg-red-500 hover:bg-red-600 text-white",
  };

  // Tailwind classes based on size
  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-6 py-4 text-lg",
  };

  return (
    <button
      disabled={disabled || loading}
      className={`
        rounded-2xl font-semibold transition-colors duration-200
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};
