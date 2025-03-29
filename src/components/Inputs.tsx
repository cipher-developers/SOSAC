import React, { ChangeEvent, useRef } from "react";
import { images } from "../images";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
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
        required={required}
        className={`${className} p-2 border ${
          error && touched && "!border-red-500"
        } border-gray-200 rounded-xl outline-0 h-[3rem] w-full`}
      />
      {error && touched && (
        <p className="text-red-500 text-xs mt-1">{error}</p> // ✅ Display error
      )}
      {error && touched && (
        <images.InfoCircle className="w-[1.5rem] absolute fill-red-500 h-[1.5rem] top-10 right-2" />
      )}
      {/* {type === "password" && (
        <images.InfoCircle className="w-[1.5rem] absolute fill-red-500 h-[1.5rem] top-10 right-2" />
      )} */}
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

export const PhoneInputs = ({
  label,
  placeholder,
  name,
  onChange,
  className,
  value,
  error,
  touched,
  onBlur,
}: {
  label: string;
  placeholder: string;
  name: string;
  onChange: any;
  className?: string;
  value: any;
  error?: any;
  touched?: any;
  onBlur?: any;
}) => {
  console.log(placeholder, name, className);
  return (
    <div className="w-full flex flex-col gap-0.5">
      <label className="text-sm mb-2 font-medium">{label}</label>
      <PhoneInput
        country={"us"}
        onChange={onChange}
        inputClass={`${
          error && touched && "!border-red-500"
        } !w-full !h-[3rem]  !rounded-xl`}
        buttonClass={`${error && touched && "!border-red-500"}
         !bg-gray-100 hover:bg-white  !w-[3rem]`}
        containerClass={`${error && touched && "!border-red-500 w-[100%]"}`}
        value={value}
        onBlur={onBlur}
      />
      {error && touched && (
        <p className="text-red-500 text-xs mt-1">{error}</p> // ✅ Display error
      )}
    </div>
  );
};

interface File {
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
export const FileUpload: React.FC<File> = ({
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleIconClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Trigger file input click
    }
  };

  return (
    <div className="flex relative items-start flex-col">
      <label htmlFor="email" className="text-sm mb-2 font-medium">
        {label}
      </label>

      <input
        disabled={true}
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value} // Bind to Formik's state
        // onChange={onChange} // Set specific field value
        onBlur={onBlur}
        required={required}
        className={`${className} ${
          error && touched && "border-red-500"
        } p-2 border border-gray-200 rounded-xl outline-0 h-[3rem] w-full`}
      />
      {error && touched && (
        <p className="text-red-500 text-xs mt-1">{error}</p> // ✅ Display error
      )}

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={onChange}
      />

      <images.AuthFile
        onClick={handleIconClick} // Trigger file input on click
        className="w-[1.5rem] absolute cursor-pointer h-[1.5rem] top-10 right-2"
      />
    </div>
  );
};
