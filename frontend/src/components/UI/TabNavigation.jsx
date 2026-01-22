import React from 'react';
import styled from 'styled-components';

const TabContainer = styled.div`
  display: flex;
  gap: 8px;
  border-bottom: 2px solid #f0f0f0;
  margin-bottom: 24px;
  
  .dark & {
    border-bottom-color: #374151;
  }
`;

const Tab = styled.button`
  padding: 12px 20px;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  font-weight: 500;
  font-size: 0.875rem;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: -2px;
  
  &:hover {
    color: #333;
    background: rgba(74, 144, 226, 0.05);
  }
  
  .dark & {
    color: #9ca3af;
  }
  
  .dark &:hover {
    color: #f3f4f6;
    background: rgba(74, 144, 226, 0.1);
  }
  
  ${props => props.active && `
    color: #4a90e2;
    border-bottom-color: #4a90e2;
    background: rgba(74, 144, 226, 0.05);
  `}
  
  ${props => props.active && `
    .dark & {
      color: #60a5fa;
      border-bottom-color: #60a5fa;
      background: rgba(96, 165, 250, 0.1);
    }
  `}
`;

const TabNavigation = ({ tabs, activeTab, onChangeTab }) => {
  return (
    <TabContainer>
      {tabs.map((tab) => (
        <Tab
          key={tab.id}
          active={activeTab === tab.id}
          onClick={() => onChangeTab(tab.id)}
        >
          {tab.label}
        </Tab>
      ))}
    </TabContainer>
  );
};

export default TabNavigation;
