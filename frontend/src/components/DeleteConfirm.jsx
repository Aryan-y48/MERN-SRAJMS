import React from "react";
import CustomButton from "./CustomButton";
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
`;

const Modal = styled.div`
  background: white;
  border-radius: 0.5rem;
  padding: 2rem;
  max-width: 24rem;
  width: 100%;
  margin: 0 1rem;
  transform: transition-all duration-300 ease-in-out;
  
  .dark & {
    background: #1f2937;
  }
`;

const Title = styled.h3`
  font-size: 1.125rem;
  font-weight: 500;
  margin-bottom: 1rem;
  color: #1a1a1a;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const Message = styled.p`
  color: #6b7280;
  margin-bottom: 1.5rem;
  
  .dark & {
    color: #9ca3af;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
`;

const DeleteConfirm = ({ isOpen, onClose, onConfirm, message }) => {
  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <Title>Confirm Delete</Title>

        <Message>
          {message ||
            "Are you sure you want to delete this item? This action cannot be undone."}
        </Message>

        <Actions>
          <CustomButton onClick={onClose} variant="secondary">
            Cancel
          </CustomButton>
          <CustomButton onClick={onConfirm} variant="danger">
            Delete
          </CustomButton>
        </Actions>
      </Modal>
    </Overlay>
  );
};

export default DeleteConfirm;
