import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ label, id, type = 'text', icon: Icon, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="form-group animate-fade-in delay-100">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <div className="form-input-wrapper">
        {Icon && (
          <div className="input-icon input-icon-left">
            <Icon size={18} />
          </div>
        )}
        <input
          id={id}
          type={inputType}
          className={`form-input ${Icon ? 'has-icon-left' : ''} ${isPassword ? 'has-icon-right' : ''}`}
          {...props}
        />
        {isPassword && (
          <div 
            className="input-icon input-icon-right" 
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;
