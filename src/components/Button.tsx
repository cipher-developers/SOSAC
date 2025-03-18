import React from "react";
import Spinner from "./Spinner";

const Button = ({
  loading,
  onClick,
  value,
}: {
  loading: boolean;
  onClick: any;
  value: any;
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      type="submit"
      className="disabled:bg-slate-700 gap-3  mt-5 font-semibold bg-[#333] text-gray-100 w-full py-3 rounded-lg flex items-center justify-center text-sm"
    >
      {loading && <Spinner className="w-4 h-4 " />}
      {loading ? "Processing" : value}
    </button>
  );
};
export default Button;
interface ButtonProps {
  loading?: boolean;
  onClick?: () => void;

  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
  children: React.ReactNode;
}

export const NewButton: React.FC<ButtonProps> = ({
  loading = false,
  onClick,
  type = "button",
  className = "",
  disabled = false,
  children,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      type={type}
      className={`disabled:bg-slate-700 gap-3 mt-5  font-semibold bg-[#333] text-gray-100 w-full py-3 rounded-lg flex items-center justify-center text-sm ${className}`}
    >
      {loading && <Spinner className="w-4 h-4" />}
      {loading ? "Processing" : children}
    </button>
  );
};
