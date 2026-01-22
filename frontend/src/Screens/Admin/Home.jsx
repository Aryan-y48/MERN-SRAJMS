import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { toast, Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Profile from "./Profile";
import { useNavigate, useLocation } from "react-router-dom";
import styled from 'styled-components';
import { FiUser, FiMail, FiPhone, FiCalendar, FiUsers, FiBook, FiAward, FiTrendingUp, FiSettings, FiShield, FiDatabase, FiActivity } from 'react-icons/fi';
import EnhancedQuickActions from "../../components/UI/EnhancedQuickActions";
import {
  Container,
  Header,
  HeaderContent,
  Title,
  Subtitle,
  StatsContainer,
  StatCard,
  StatIcon,
  StatValue,
  StatLabel,
  ActionButton,
  HeaderActions,
  BackButton,
  LoadingSpinner,
  EmptyState,
  EmptyStateIcon,
  EmptyStateText,
  ModernPageLayout
} from "../../components/UI/ModernPageLayout";

const WelcomeSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1.5rem;
  padding: 3rem;
  margin-bottom: 3rem;
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    animation: float 20s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    50% { transform: translate(-30px, -30px) rotate(180deg); }
  }
  
  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const WelcomeContent = styled.div`
  position: relative;
  z-index: 1;
`;

const WelcomeTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  margin: 0 0 1rem 0;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const WelcomeSubtitle = styled.p`
  font-size: 1.25rem;
  margin: 0 0 2rem 0;
  opacity: 0.9;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const WelcomeStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
`;

const WelcomeStat = styled.div`
  text-align: center;
`;

const WelcomeStatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const WelcomeStatLabel = styled.div`
  font-size: 0.875rem;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const SystemStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const SystemStatCard = styled.div`
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
  
  .dark & {
    background: #1f2937;
    border-color: #374151;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
    
    &:hover {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3);
    }
  }
`;

const SystemStatHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const SystemStatIcon = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
        `;
      case 'success':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
        `;
      case 'warning':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        `;
      case 'danger':
        return `
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
        `;
      case 'info':
        return `
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          color: white;
        `;
      case 'purple':
        return `
          background: linear-gradient(135deg, #8b5cf6, #7c3aed);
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

const SystemStatTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const SystemStatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 1rem 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const SystemStatDescription = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  
  .dark & {
    color: #9ca3af;
  }
`;

const SystemStatus = styled.div`
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid #e5e7eb;
  
  .dark & {
    background: #1f2937;
    border-color: #374151;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
  }
`;

const StatusHeader = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 1.5rem 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const StatusList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-radius: 0.75rem;
  background: #f9fafb;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f3f4f6;
  }
  
  .dark & {
    background: #374151;
    
    &:hover {
      background: #4b5563;
    }
  }
`;

const StatusInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatusIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  
  ${props => {
    switch (props.status) {
      case 'healthy':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
        `;
      case 'warning':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        `;
      case 'error':
        return `
          background: linear-gradient(135deg, #ef4444, #dc2626);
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

const StatusContent = styled.div`
  flex: 1;
`;

const StatusTitle = styled.div`
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const StatusDescription = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  
  .dark & {
    color: #9ca3af;
  }
`;

const StatusBadge = styled.div`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  
  ${props => {
    switch (props.status) {
      case 'healthy':
        return `
          background: #10b981;
          color: white;
        `;
      case 'warning':
        return `
          background: #f59e0b;
          color: white;
        `;
      case 'error':
        return `
          background: #ef4444;
          color: white;
        `;
      default:
        return `
          background: #6b7280;
          color: white;
        `;
    }
  }}
`;

const Home = () => {
  const [profileData, setProfileData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");

  const fetchUserDetails = async () => {
    setIsLoading(true);
    try {
      toast.loading("Loading user details...");
      const response = await axiosWrapper.get(`/admin/my-details`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      if (response.data.success) {
        setProfileData(response.data.data);
        dispatch(setUserData(response.data.data));
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Error fetching user details"
      );
    } finally {
      setIsLoading(false);
      toast.dismiss();
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const getAdminStats = () => {
    // Mock stats - in real app, these would come from API
    return [
      { label: "Total Students", value: "1,250" },
      { label: "Total Faculty", value: "85" },
      { label: "Active Courses", value: "42" },
      { label: "System Health", value: "98%" }
    ];
  };

  const getSystemStats = () => {
    // Mock system stats
    return [
      {
        title: "Database Status",
        value: "Healthy",
        description: "All systems operational",
        variant: "success",
        icon: FiDatabase
      },
      {
        title: "Server Load",
        value: "45%",
        description: "Optimal performance",
        variant: "primary",
        icon: FiActivity
      },
      {
        title: "Storage Used",
        value: "67%",
        description: "2.1TB of 3.2TB used",
        variant: "warning",
        icon: FiShield
      },
      {
        title: "Active Sessions",
        value: "342",
        description: "Users currently online",
        variant: "info",
        icon: FiUsers
      },
      {
        title: "Backup Status",
        value: "Complete",
        description: "Last backup: 2 hours ago",
        variant: "success",
        icon: FiSettings
      },
      {
        title: "Security Alerts",
        value: "0",
        description: "No threats detected",
        variant: "success",
        icon: FiShield
      }
    ];
  };

  const getSystemStatus = () => {
    // Mock system status
    return [
      {
        title: "Authentication Service",
        description: "User login and authorization",
        status: "healthy",
        icon: FiShield
      },
      {
        title: "Database Connection",
        description: "Primary database cluster",
        status: "healthy",
        icon: FiDatabase
      },
      {
        title: "File Storage",
        description: "Document and media storage",
        status: "warning",
        icon: FiActivity
      },
      {
        title: "Email Service",
        description: "Notification system",
        status: "healthy",
        icon: FiMail
      }
    ];
  };

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <LoadingSpinner />
          <div style={{ marginTop: '1rem' }}>Loading admin dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Container>
        <WelcomeSection>
          <WelcomeContent>
            <WelcomeTitle>
              Welcome back, {profileData?.firstName || 'Administrator'}! 👋
            </WelcomeTitle>
            <WelcomeSubtitle>
              Managing the student records and journal management system with precision and care.
            </WelcomeSubtitle>
            <WelcomeStats>
              {getAdminStats().map((stat, index) => (
                <WelcomeStat key={index}>
                  <WelcomeStatValue>{stat.value}</WelcomeStatValue>
                  <WelcomeStatLabel>{stat.label}</WelcomeStatLabel>
                </WelcomeStat>
              ))}
            </WelcomeStats>
          </WelcomeContent>
        </WelcomeSection>

        <SystemStats>
          {getSystemStats().map((stat, index) => {
            const Icon = stat.icon;
            return (
              <SystemStatCard key={index}>
                <SystemStatHeader>
                  <SystemStatIcon variant={stat.variant}>
                    <Icon />
                  </SystemStatIcon>
                  <SystemStatTitle>{stat.title}</SystemStatTitle>
                </SystemStatHeader>
                <SystemStatValue>{stat.value}</SystemStatValue>
                <SystemStatDescription>{stat.description}</SystemStatDescription>
              </SystemStatCard>
            );
          })}
        </SystemStats>

        <EnhancedQuickActions userRole="admin" />

        <SystemStatus>
          <StatusHeader>System Status</StatusHeader>
          <StatusList>
            {getSystemStatus().map((status, index) => {
              const Icon = status.icon;
              return (
                <StatusItem key={index}>
                  <StatusInfo>
                    <StatusIcon status={status.status}>
                      <Icon />
                    </StatusIcon>
                    <StatusContent>
                      <StatusTitle>{status.title}</StatusTitle>
                      <StatusDescription>{status.description}</StatusDescription>
                    </StatusContent>
                  </StatusInfo>
                  <StatusBadge status={status.status}>
                    {status.status}
                  </StatusBadge>
                </StatusItem>
              );
            })}
          </StatusList>
        </SystemStatus>
      </Container>
      <Toaster />
    </>
  );
};

export default Home;

