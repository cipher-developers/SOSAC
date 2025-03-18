import React, { ChangeEvent } from "react";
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
    <div className="flex items-start flex-col">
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
