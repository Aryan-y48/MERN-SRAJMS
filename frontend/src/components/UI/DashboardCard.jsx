import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 24px;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    transform: translateY(-2px);
  }
  
  /* Dark mode styles */
  .dark & {
    background: #1f2937;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    color: #f3f4f6;
  }
  
  .dark &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  }
`;

const DashboardCard = ({ children, className = '' }) => {
  return <Card className={className}>{children}</Card>;
};

export default DashboardCard;
