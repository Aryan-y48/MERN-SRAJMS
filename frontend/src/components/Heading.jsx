import React from "react";
import styled from 'styled-components';

const HeadingContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width-full;
`;

const HeadingText = styled.p`
  font-weight: 600;
  font-size: 1.875rem;
  border-left: 8px solid #ef4444;
  padding-left: 0.75rem;
  color: #1a1a1a;
  margin: 0;
  
  .dark & {
    color: #f3f4f6;
    border-left-color: #dc2626;
  }
`;

const Heading = (props) => {
  return (
    <HeadingContainer>
      <HeadingText>
        {props.title}
      </HeadingText>
    </HeadingContainer>
  );
};

export default Heading;
