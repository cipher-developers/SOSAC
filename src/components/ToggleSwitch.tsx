import React from "react";

interface ToggleSwitchProps {
  isToggled: boolean;
  onToggle: () => void;
  disabled?: boolean; 

}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isToggled, onToggle, disabled= false }) => {
  return (
    <div className="flex items-center">
      <label className="flex items-center cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only"
            checked={isToggled}
            onChange={onToggle} 
            disabled={disabled} 

          />
          <div
            className={`block w-10 h-5 rounded-full transition ${
              isToggled ? "bg-[#42B239]" : "bg-gray-300"
            }`}
          />
          <div
            className={`dot absolute left-[2px] top-[2px] transition ${
              isToggled
                ? "transform translate-x-full bg-white left-[7px]"
                : "bg-white"
            } w-4 h-4 rounded-full`}
          />
        </div>
      </label>
    </div>
  );
};

export default ToggleSwitch;
