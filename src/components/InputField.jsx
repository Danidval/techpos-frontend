import React from 'react';

const InputField = ({ label, type, value, onChange, error, placeholder, required }) => {
  return (
    <div className="form-group">
      <label>{label} {required && <span className="required">*</span>}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
};

export default InputField;