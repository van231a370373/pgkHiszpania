import React from 'react';

interface SelectProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
}

const Select: React.FC<SelectProps> = ({
  label,
  name,
  value,
  onChange,
  options
}) => {
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-pgk-blue">
        {label}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="
            w-full px-4 py-3 text-pgk-blue bg-white/80 border-2 border-pgk-gold/20 rounded-lg
            appearance-none focus:outline-none focus:ring-2 focus:ring-pgk-gold focus:border-pgk-gold
            transition-all duration-200 backdrop-blur-sm hover:border-pgk-gold/40
          "
        >
          {options.map(option => (
            <option key={option.value} value={option.value} className="bg-white text-pgk-blue">
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
          <svg className="w-5 h-5 text-pgk-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Select;
