import React from 'react';
import './Form.css'

const InputField = ({ id, label, type = 'text', value, onChange }) => {
  return (
    <div className="input-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
};

export default InputField;
