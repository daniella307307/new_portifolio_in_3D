import type React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  type?:"text" | "password" | "email" | "number";
}
export const Input: React.FC<InputProps> = ({ label, error, type = "text", className = "", ...props }) => {
  return (
    <div className="mb-1">
      {label && <label className="block mb-1 font-semibold text-gray-700">{label}</label>}

      <input
        type={type}
        className={`
          w-full p-3 border border-[#E8D8C4] rounded-2xl text-gray-900
          focus:outline-none focus:ring focus:ring-[#561C24] focus:border-transparent
          ${error ? "border-red-500" : "border-gray-300"}
          ${className}
        `}
        {...props}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};