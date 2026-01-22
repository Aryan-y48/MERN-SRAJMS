import React from 'react';
import styled from 'styled-components';

const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        `;
      case 'success':
        return `
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
        `;
      case 'warning':
        return `
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          color: white;
        `;
      case 'info':
        return `
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
        `;
      case 'secondary':
        return `
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
          color: #333;
          
          .dark & {
            background: linear-gradient(135deg, #4b5563 0%, #6b7280 100%);
            color: #f3f4f6;
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        `;
    }
  }}
  
  /* Dark mode hover effects */
  .dark &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  }
`;

const ActionButton = ({ children, icon, variant = 'primary', onClick, className = '' }) => {
  const handleClick = (e) => {
    e.preventDefault();
    console.log('ActionButton clicked:', { children, variant });
    if (onClick) {
      onClick(e);
    }
  };
  
  return (
    <Button variant={variant} onClick={handleClick} className={className}>
      {icon && <span>{icon}</span>}
      {children}
    </Button>
  );
};

export default ActionButton;
