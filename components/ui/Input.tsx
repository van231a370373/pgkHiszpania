import React from 'react';

interface InputProps {
  label: string;
  name: string;
  value: number | string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'number' | 'text';
  unit?: string;
  disabled?: boolean;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'number',
  unit,
  disabled = false,
  required = false
}) => {
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-pgk-blue">
        {label} {required && <span className="text-pgk-gold ml-1">•</span>}
      </label>
      <div className="relative">
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`
            w-full px-4 py-3 text-pgk-blue bg-white/80 border-2 border-pgk-gold/20 rounded-lg
            placeholder-pgk-blue/50 focus:outline-none focus:ring-2 focus:ring-pgk-gold
            focus:border-pgk-gold transition-all duration-200 backdrop-blur-sm
            ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-50' : 'hover:border-pgk-gold/40'}
            ${unit ? 'pr-12' : ''}
          `}
        />
        {unit && (
          <span className="absolute inset-y-0 right-3 flex items-center text-sm font-semibold text-pgk-gold">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
