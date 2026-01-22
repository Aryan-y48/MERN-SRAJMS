import React from 'react';
import styled from 'styled-components';

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  color: #dc3545;
`;

const ErrorIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 16px;
`;

const ErrorTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #dc3545;
  margin-bottom: 8px;
`;

const ErrorMessage = styled.p`
  font-size: 0.875rem;
  color: #666;
  max-width: 400px;
  margin-bottom: 16px;
`;

const RetryButton = styled.button`
  padding: 8px 16px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  transition: background 0.3s ease;

  &:hover {
    background: #c82333;
  }
`;

const ErrorState = ({ message = 'Something went wrong', onRetry }) => {
  return (
    <ErrorContainer>
      <ErrorIcon>⚠️</ErrorIcon>
      <ErrorTitle>Error</ErrorTitle>
      <ErrorMessage>{message}</ErrorMessage>
      {onRetry && <RetryButton onClick={onRetry}>Try Again</RetryButton>}
    </ErrorContainer>
  );
};

export default ErrorState;
