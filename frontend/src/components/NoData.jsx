import React from "react";
import styled from 'styled-components';

const NoDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  margin: 5rem 0;
`;

const NoDataImage = styled.img`
  width: 16rem;
  height: 16rem;
`;

const NoDataText = styled.p`
  color: #6b7280;
  margin-top: 0.5rem;
  
  .dark & {
    color: #9ca3af;
  }
`;

const NoData = ({ title }) => {
  return (
    <NoDataContainer>
      <NoDataImage src="/assets/empty.svg" alt="No data" />
      <NoDataText>{title || "No data found"}</NoDataText>
    </NoDataContainer>
  );
};

export default NoData;
