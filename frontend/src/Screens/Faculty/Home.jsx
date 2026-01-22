import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { toast, Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import styled from 'styled-components';
import { FiUser, FiMail, FiPhone, FiCalendar, FiUsers, FiBook, FiAward, FiTrendingUp, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';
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
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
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

const QuickStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const QuickStatCard = styled.div`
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

const QuickStatHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const QuickStatIcon = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  
  ${props => {
    switch (props.variant) {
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
          background: linear-gradient(135deg, #3b82f6, #2563eb);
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

const QuickStatTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const QuickStatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 1rem 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const QuickStatDescription = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  
  .dark & {
    color: #9ca3af;
  }
`;

const RecentActivity = styled.div`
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

const ActivityHeader = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 1.5rem 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 0.75rem;
  background: #f9fafb;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f3f4f6;
    transform: translateX(4px);
  }
  
  .dark & {
    background: #374151;
    
    &:hover {
      background: #4b5563;
    }
  }
`;

const ActivityIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const ActivityTime = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  
  .dark & {
    color: #9ca3af;
  }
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
      const response = await axiosWrapper.get(`/faculty/my-details`, {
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

  const getFacultyStats = () => {
    // Mock stats - in real app, these would come from API
    return [
      { label: "Total Students", value: "120" },
      { label: "Classes Today", value: "4" },
      { label: "Pending Grades", value: "15" },
      { label: "Avg Attendance", value: "87%" }
    ];
  };

  const getQuickStats = () => {
    // Mock quick stats
    return [
      {
        title: "Today's Classes",
        value: "4",
        description: "2 completed, 2 remaining",
        variant: "success",
        icon: FiCheckCircle
      },
      {
        title: "Pending Assignments",
        value: "23",
        description: "Need grading by Friday",
        variant: "warning",
        icon: FiClock
      },
      {
        title: "Student Issues",
        value: "3",
        description: "Require attention",
        variant: "danger",
        icon: FiAlertCircle
      },
      {
        title: "Office Hours",
        value: "2-4 PM",
        description: "Available for consultation",
        variant: "info",
        icon: FiCalendar
      }
    ];
  };

  const getRecentActivity = () => {
    // Mock activity data
    return [
      {
        title: "Marked attendance for CS101",
        time: "1 hour ago",
        icon: FiCheckCircle
      },
      {
        title: "Uploaded new study materials",
        time: "3 hours ago",
        icon: FiBook
      },
      {
        title: "Graded Mathematics assignments",
        time: "5 hours ago",
        icon: FiAward
      },
      {
        title: "Conducted Physics lab session",
        time: "1 day ago",
        icon: FiUsers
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
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <LoadingSpinner />
          <div style={{ marginTop: '1rem' }}>Loading your dashboard...</div>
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
              Welcome back, {profileData?.firstName || 'Professor'}! 👋
            </WelcomeTitle>
            <WelcomeSubtitle>
              Ready to inspire and educate today? Here's your teaching dashboard.
            </WelcomeSubtitle>
            <WelcomeStats>
              {getFacultyStats().map((stat, index) => (
                <WelcomeStat key={index}>
                  <WelcomeStatValue>{stat.value}</WelcomeStatValue>
                  <WelcomeStatLabel>{stat.label}</WelcomeStatLabel>
                </WelcomeStat>
              ))}
            </WelcomeStats>
          </WelcomeContent>
        </WelcomeSection>

        <QuickStats>
          {getQuickStats().map((stat, index) => {
            const Icon = stat.icon;
            return (
              <QuickStatCard key={index}>
                <QuickStatHeader>
                  <QuickStatIcon variant={stat.variant}>
                    <Icon />
                  </QuickStatIcon>
                  <QuickStatTitle>{stat.title}</QuickStatTitle>
                </QuickStatHeader>
                <QuickStatValue>{stat.value}</QuickStatValue>
                <QuickStatDescription>{stat.description}</QuickStatDescription>
              </QuickStatCard>
            );
          })}
        </QuickStats>

        <EnhancedQuickActions userRole="faculty" />

        <RecentActivity>
          <ActivityHeader>Recent Activity</ActivityHeader>
          <ActivityList>
            {getRecentActivity().map((activity, index) => {
              const Icon = activity.icon;
              return (
                <ActivityItem key={index}>
                  <ActivityIcon>
                    <Icon />
                  </ActivityIcon>
                  <ActivityContent>
                    <ActivityTitle>{activity.title}</ActivityTitle>
                    <ActivityTime>{activity.time}</ActivityTime>
                  </ActivityContent>
                </ActivityItem>
              );
            })}
          </ActivityList>
        </RecentActivity>
      </Container>
      <Toaster />
    </>
  );
};

export default Home;
