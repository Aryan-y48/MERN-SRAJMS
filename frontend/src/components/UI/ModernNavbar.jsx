import React from 'react';
import { FiLogOut } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import { RxDashboard } from 'react-icons/rx';
import CustomButton from '../CustomButton';
import ThemeToggle from '../ThemeToggle';
import styled from 'styled-components';

const NavbarContainer = styled.div`
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 16px 24px;
  margin-bottom: 24px;
  border-radius: 0 0 16px 16px;
  
  .dark & {
    background: #1f2937;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
`;

const NavbarContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  cursor: pointer;
  
  &:hover {
    color: #4a90e2;
  }
  
  .dark & {
    color: #f3f4f6;
  }
  
  .dark &:hover {
    color: #60a5fa;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const ModernNavbar = () => {
  const router = useLocation();
  const navigate = useNavigate();

  const logouthandler = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userType");
    navigate("/");
  };

  return (
    <NavbarContainer>
      <NavbarContent>
        <Logo onClick={() => navigate("/")}>
          <RxDashboard />
          {router.state && router.state.type} Dashboard
        </Logo>
        <Actions>
          <ThemeToggle />
          <CustomButton variant="danger" onClick={logouthandler}>
            Logout
            <FiLogOut />
          </CustomButton>
        </Actions>
      </NavbarContent>
    </NavbarContainer>
  );
};

export default ModernNavbar;
