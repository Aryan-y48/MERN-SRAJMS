import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-bottom: 32px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const Subtitle = styled.p`
  font-size: 0.875rem;
  color: #666;
  margin: 4px 0 0 0;
  
  .dark & {
    color: #9ca3af;
  }
`;

const SectionContainer = ({ title, subtitle, children, rightContent }) => {
  return (
    <Container>
      {(title || rightContent) && (
        <Header>
          <div>
            {title && <Title>{title}</Title>}
            {subtitle && <Subtitle>{subtitle}</Subtitle>}
          </div>
          {rightContent}
        </Header>
      )}
      {children}
    </Container>
  );
};

export default SectionContainer;
