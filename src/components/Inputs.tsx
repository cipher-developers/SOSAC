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
        value={value}
        onChange={onChange}
        required={required}
        className={`${className} p-2 border border-gray-200 rounded-xl outline-0 h-[3rem] w-full`}
      />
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
