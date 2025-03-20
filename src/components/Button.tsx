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
      className="disabled:bg-slate-700 gap-3 cursor-pointer  mt-5 font-semibold bg-[#333] text-gray-100 w-full py-3 rounded-lg flex items-center justify-center text-sm"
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
  outline?: boolean;
}

export const NewButton: React.FC<ButtonProps> = ({
  loading = false,
  onClick,
  type = "button",
  className = "",
  disabled = false,
  children,
  outline = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      type={type}
      className={`${
        outline
          ? "bg-white border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
          : "bg-blue-500 text-white"
      } disabled:bg-slate-700 disabled:cursor-not-allowed disabled:text-white disabled:border-0 gap-3 mt-5  font-semibold border cursor-pointer text-black w-full py-3 rounded-lg flex items-center justify-center text-sm ${className}`}
    >
      {loading && <Spinner className="w-4 h-4" />}
      {loading ? "Processing" : children}
    </button>
  );
};

export const TimeButton: React.FC<ButtonProps> = ({
  loading = false,
  onClick,
  type = "button",
  className = "",
  disabled = false,
  children,
  outline = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`${
        outline
          ? "bg-white border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
          : "bg-blue-500"
      } disabled:bg-slate-700 gap-3 mt-5  font-semibold border cursor-pointer text-black w-full py-3 rounded-lg flex items-center justify-center text-sm ${className}`}
    >
      {loading && <Spinner className="w-4 h-4" />}
      {children}
    </button>
  );
};
