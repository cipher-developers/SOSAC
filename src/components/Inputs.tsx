import React, { ChangeEvent } from "react";
import { images } from "../images";
interface InputProps {
  id: string;
  type?: string;
  placeholder?: string;
  value: string;
  name: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
  label: string;
  onBlur?: any;
  error?: any;
  touched?: any;
}
const Input: React.FC<InputProps> = ({
  id,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  required = false,
  className,
  label,
  onBlur,
  error,
  touched,
}) => {
  return (
    <div className="flex relative items-start flex-col">
      <label htmlFor="email" className="text-sm mb-2 font-medium">
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value} // Bind to Formik's state
        onChange={onChange} // Set specific field value
        onBlur={onBlur}
        // required={required}
        className={`${className} p-2 border border-gray-200 rounded-xl outline-0 h-[3rem] w-full`}
      />
      {error && touched && (
        <p className="text-red-500 text-xs mt-1">{error}</p> // ✅ Display error
      )}
      {error && touched && (
        <images.InfoCircle className="w-[1.5rem] absolute fill-red-500 h-[1.5rem] top-10 right-2" />
      )}
    </div>
  );
};

export default Input;

interface CheckboxProps {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  checked,
  onCheckedChange,
}) => {
  return (
    <input
      id={id}
      type="checkbox"
      checked={checked}
      onChange={(e) => onCheckedChange(e.target.checked)}
      className="w-5 h-5 accent-blue-500 cursor-pointer"
    />
  );
};
