import React from "react";
import styled from 'styled-components';

const Button = styled.button`
  px-4 py-2 rounded-md;
  font-medium text-sm;
  transition-all duration-300 ease-in-out;
  shadow-md hover:shadow-lg;
  transform hover:-translate-y-0.5;
  disabled:opacity-50 disabled:cursor-not-allowed;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  
  ${props => {
    switch (props.variant) {
      case "primary":
        return `
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          color: white;
          
          &:hover {
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          }
        `;
      case "secondary":
        return `
          background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%);
          color: white;
          
          &:hover {
            background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
          }
        `;
      case "danger":
        return `
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
          
          &:hover {
            background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          color: white;
          
          &:hover {
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          }
        `;
    }
  }}
  
  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const CustomButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  variant = "primary",
}) => {
  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      variant={variant}
      className={className}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
