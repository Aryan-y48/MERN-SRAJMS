import React from 'react';
import styled from 'styled-components';

const FieldContainer = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
  color: #374151;
  
  .dark & {
    color: #d1d5db;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  background: white;
  color: #1f2937;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
  }
  
  .dark & {
    background: #374151;
    border-color: #4b5563;
    color: #f3f4f6;
    
    &:focus {
      border-color: #60a5fa;
      box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.2);
    }
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  background: white;
  color: #1f2937;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
  }
  
  .dark & {
    background: #374151;
    border-color: #4b5563;
    color: #f3f4f6;
    
    &:focus {
      border-color: #60a5fa;
      box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.2);
    }
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  background: white;
  color: #1f2937;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
  }
  
  .dark & {
    background: #374151;
    border-color: #4b5563;
    color: #f3f4f6;
    
    &:focus {
      border-color: #60a5fa;
      box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.2);
    }
  }
  
  option {
    background: white;
    color: #1f2937;
  }
`;

const FormField = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  options = [], 
  placeholder = '', 
  required = false,
  style = {},
  children 
}) => {
  if (type === 'select') {
    return (
      <FieldContainer>
        <Label>{label}</Label>
        <Select value={value} onChange={onChange} required={required}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value || option} value={option.value || option}>
              {option.label || option}
            </option>
          ))}
        </Select>
      </FieldContainer>
    );
  }

  if (type === 'textarea') {
    return (
      <FieldContainer>
        <Label>{label}</Label>
        <Textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          style={style}
        />
      </FieldContainer>
    );
  }

  return (
    <FieldContainer>
      <Label>{label}</Label>
      <Input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
      {children}
    </FieldContainer>
  );
};

export default FormField;
