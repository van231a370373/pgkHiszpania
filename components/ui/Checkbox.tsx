import React from 'react';

interface CheckboxProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, name, checked, onChange }) => {
  return (
    <label className="flex items-center space-x-3 cursor-pointer group">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="
          w-5 h-5 text-pgk-gold bg-white/80 border-2 border-pgk-gold/20 rounded
          focus:ring-pgk-gold focus:ring-2 focus:bg-pgk-gold/10
          transition-all duration-200 cursor-pointer
        "
      />
      <span className="text-pgk-blue font-medium group-hover:text-pgk-gold transition-colors duration-200">
        {label}
      </span>
    </label>
  );
};

export default Checkbox;
