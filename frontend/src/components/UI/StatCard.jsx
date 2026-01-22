import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid #f0f0f0;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
  
  /* Dark mode styles */
  .dark & {
    background: #1f2937;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
    border-color: #374151;
  }
  
  .dark &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  }
`;

const Value = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
  line-height: 1;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const Label = styled.div`
  font-size: 0.875rem;
  color: #666;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  .dark & {
    color: #9ca3af;
  }
`;

const Icon = styled.div`
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: #4a90e2;
`;

const StatCard = ({ value, label, icon, color = '#4a90e2' }) => {
  return (
    <Card>
      {icon && <Icon style={{ color }}>{icon}</Icon>}
      <Value>{value}</Value>
      <Label>{label}</Label>
    </Card>
  );
};

export default StatCard;
