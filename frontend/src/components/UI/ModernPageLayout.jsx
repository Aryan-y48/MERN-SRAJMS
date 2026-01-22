import React from 'react';
import styled from 'styled-components';
import { FiPlus, FiEdit2, FiTrash2, FiCheck, FiX, FiCalendar, FiCheckCircle, FiCircle, FiArrowLeft } from 'react-icons/fi';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e5e7eb;
  
  .dark & {
    border-bottom-color: #374151;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`;

export const HeaderContent = styled.div`
  flex: 1;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
  line-height: 1.2;
  
  .dark & {
    color: #f3f4f6;
  }
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const Subtitle = styled.p`
  color: #6b7280;
  margin: 0.5rem 0 0 0;
  font-size: 1.125rem;
  
  .dark & {
    color: #9ca3af;
  }
`;

export const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const StatCard = styled.div`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid #e5e7eb;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }
  
  .dark & {
    background: #1f2937;
    border-color: #374151;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
    
    &:hover {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3);
    }
  }
`;

export const StatIcon = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 1.5rem;
  
  ${props => {
    switch (props.variant) {
      case 'total':
        return `
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
        `;
      case 'completed':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
        `;
      case 'pending':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        `;
      case 'rate':
        return `
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
        `;
      case 'attendance':
        return `
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          color: white;
        `;
      case 'assignments':
        return `
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: white;
        `;
      case 'grades':
        return `
          background: linear-gradient(135deg, #84cc16, #65a30d);
          color: white;
        `;
      case 'library':
        return `
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
          color: white;
        `;
      case 'performance':
        return `
          background: linear-gradient(135deg, #ec4899, #db2777);
          color: white;
        `;
      case 'exams':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        `;
      default:
        return `
          background: linear-gradient(135deg, #6b7280, #4b5563);
          color: white;
        `;
    }
  }}
`;

export const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
  line-height: 1;
  
  .dark & {
    color: #f3f4f6;
  }
`;

export const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  
  .dark & {
    color: #9ca3af;
  }
`;

export const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  min-width: 100px;
  justify-content: center;
  
  &:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          
          &:hover:not(:disabled) {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
          }
          
          &:focus-visible {
            outline-color: #3b82f6;
          }
        `;
      case 'success':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          
          &:hover:not(:disabled) {
            background: linear-gradient(135deg, #059669, #047857);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
          }
          
          &:focus-visible {
            outline-color: #10b981;
          }
        `;
      case 'danger':
        return `
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          
          &:hover:not(:disabled) {
            background: linear-gradient(135deg, #dc2626, #b91c1c);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
          }
          
          &:focus-visible {
            outline-color: #ef4444;
          }
        `;
      case 'secondary':
        return `
          background: linear-gradient(135deg, #6b7280, #4b5563);
          color: white;
          
          &:hover:not(:disabled) {
            background: linear-gradient(135deg, #4b5563, #374151);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(107, 114, 128, 0.4);
          }
          
          &:focus-visible {
            outline-color: #6b7280;
          }
        `;
      case 'info':
        return `
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          color: white;
          
          &:hover:not(:disabled) {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
          }
          
          &:focus-visible {
            outline-color: #06b6d4;
          }
        `;
      case 'warning':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
          
          &:hover:not(:disabled) {
            background: linear-gradient(135deg, #d97706, #b45309);
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
          }
          
          &:focus-visible {
            outline-color: #f59e0b;
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #6b7280, #4b5563);
          color: white;
        `;
    }
  }}
`;

export const HeaderActions = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
`;

export const BackButton = styled(ActionButton).attrs({ variant: 'secondary' })`
  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #4b5563, #374151);
  }
`;

export const LoadingSpinner = styled.div`
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid currentColor;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 1s linear infinite;
  margin-right: 0.5rem;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
  
  .dark & {
    color: #9ca3af;
  }
`;

export const EmptyStateIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
`;

export const EmptyStateText = styled.p`
  font-size: 1.125rem;
  margin: 0;
  line-height: 1.6;
`;

// Breadcrumb components
export const Breadcrumb = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
`;

export const BreadcrumbItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const BreadcrumbSeparator = styled.span`
  color: #9ca3af;
  font-weight: 500;
`;

export const BreadcrumbLink = styled.a`
  color: #6b7280;
  text-decoration: none;
  transition: color 0.2s ease;
  font-weight: 500;
  
  &:hover {
    color: #3b82f6;
  }
  
  .dark & {
    color: #9ca3af;
    
    &:hover {
      color: #60a5fa;
    }
  }
`;

export const BreadcrumbCurrent = styled.span`
  color: #1f2937;
  font-weight: 600;
  
  .dark & {
    color: #f3f4f6;
  }
`;

// Enhanced page layout component with animations and micro-interactions
export const ModernPageLayout = ({ 
  title, 
  subtitle, 
  children, 
  showBackButton = true,
  backAction = () => window.history.back(),
  extraActions = null,
  stats = null,
  showBreadcrumb = false,
  breadcrumbItems = []
}) => {
  return (
    <Container>
      <Header>
        <HeaderContent>
          {showBreadcrumb && breadcrumbItems.length > 0 && (
            <Breadcrumb>
              {breadcrumbItems.map((item, index) => (
                <BreadcrumbItem key={index}>
                  {index > 0 && <BreadcrumbSeparator>/</BreadcrumbSeparator>}
                  {item.href ? (
                    <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                  ) : (
                    <BreadcrumbCurrent>{item.label}</BreadcrumbCurrent>
                  )}
                </BreadcrumbItem>
              ))}
            </Breadcrumb>
          )}
          <Title>{title}</Title>
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
        </HeaderContent>
        <HeaderActions>
          {showBackButton && (
            <BackButton onClick={backAction} aria-label="Go back">
              <FiArrowLeft /> Back to Dashboard
            </BackButton>
          )}
          {extraActions}
        </HeaderActions>
      </Header>
      
      {stats && (
        <StatsContainer>
          {stats.map((stat, index) => (
            <StatCard key={index}>
              <StatIcon variant={stat.variant}>
                {stat.icon}
              </StatIcon>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsContainer>
      )}
      
      {children}
    </Container>
  );
};

export default ModernPageLayout;
