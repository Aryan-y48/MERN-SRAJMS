import React, { useEffect, useState } from "react";
import ModernNavbar from "../../components/UI/ModernNavbar";
import { toast, Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Profile from "./Profile";
import Timetable from "./Timetable";
import Material from "./Material";
import Exam from "../Exam";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardCard from "../../components/UI/DashboardCard";
import StatCard from "../../components/UI/StatCard";
import ActionButton from "../../components/UI/ActionButton";
import SectionContainer from "../../components/UI/SectionContainer";
import TabNavigation from "../../components/UI/TabNavigation";
import LoadingState from "../../components/UI/LoadingState";
import EmptyState from "../../components/UI/EmptyState";
import ErrorState from "../../components/UI/ErrorState";
import { useStudentData } from "../../hooks/useStudentData";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`;

const HeaderLeft = styled.div``;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const Subtitle = styled.p`
  font-size: 1.125rem;
  color: #666;
  margin: 0;
  
  .dark & {
    color: #9ca3af;
  }
`;

const HeaderRight = styled.div`
  text-align: right;
`;

const StudentInfo = styled.div`
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 4px;
  
  .dark & {
    color: #9ca3af;
  }
`;

const StudentName = styled.div`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1a1a1a;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
`;

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #4a90e2;
  
  .dark & {
    background: #374151;
  }
`;

const ActivityIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #4a90e2;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 4px;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const ActivityMeta = styled.div`
  font-size: 0.875rem;
  color: #666;
  
  .dark & {
    color: #9ca3af;
  }
`;

const MENU_ITEMS = [
  { id: "home", label: "Overview", component: Profile },
  { id: "academics", label: "Academics", component: null },
  { id: "activities", label: "Activities", component: null },
  { id: "announcements", label: "Announcements", component: null },
  { id: "timetable", label: "Timetable", component: Timetable },
  { id: "material", label: "Material", component: Material },
  { id: "exam", label: "Exam", component: Exam },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "academics", label: "Academics" },
  { id: "activities", label: "Activities" },
  { id: "announcements", label: "Announcements" },
];

const FunctionalHome = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMenu, setSelectedMenu] = useState("home");
  const [activeTab, setActiveTab] = useState("overview");
  const [profileData, setProfileData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");

  const fetchUserDetails = async () => {
    setIsLoading(true);
    try {
      toast.loading("Loading user details...");
      const response = await axiosWrapper.get(`/student/my-details`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      if (response.data.success) {
        setProfileData(response.data.data);
        dispatch(setUserData(response.data.data));
        // Store user in localStorage for API hooks
        localStorage.setItem('user', JSON.stringify(response.data.data));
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
  }, [dispatch, userToken]);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const pathMenuId = urlParams.get("page") || "home";
    const validMenu = MENU_ITEMS.find((item) => item.id === pathMenuId);
    setSelectedMenu(validMenu ? validMenu.id : "home");
  }, [location.search]); // Changed from location.pathname to location.search

  // Use the custom hook to fetch student data
  const { data, loading, refetch } = useStudentData(profileData?._id);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingState message="Loading dashboard..." />;
    }

    if (selectedMenu === "home") {
      return renderOverview();
    }

    const MenuItem = MENU_ITEMS.find((item) => item.id === selectedMenu)?.component;
    return MenuItem && <MenuItem />;
  };

  const renderOverview = () => {
    return (
      <>
        <SectionContainer title="Quick Actions">
          <ActionsGrid>
            <ActionButton 
              variant="primary" 
              icon="📊"
              onClick={() => {
                console.log('Navigating to attendance');
                navigate('/student/attendance');
              }}
            >
              View Attendance
            </ActionButton>
            <ActionButton 
              variant="success" 
              icon="📝"
              onClick={() => {
                console.log('Navigating to exams');
                navigate('/student/exams');
              }}
            >
              View Exams
            </ActionButton>
            <ActionButton 
              variant="warning" 
              icon="📚"
              onClick={() => {
                console.log('Navigating to assignments');
                navigate('/student/assignments');
              }}
            >
              View Assignments
            </ActionButton>
            <ActionButton 
              variant="info" 
              icon="📈"
              onClick={() => {
                console.log('Navigating to performance');
                navigate('/student/performance');
              }}
            >
              View Performance
            </ActionButton>
            <ActionButton 
              variant="secondary" 
              icon="🏆"
              onClick={() => {
                console.log('Navigating to grades');
                navigate('/student/grades');
              }}
            >
              View Grades
            </ActionButton>
            <ActionButton 
              variant="primary" 
              icon="📖"
              onClick={() => {
                console.log('Navigating to library');
                navigate('/student/library');
              }}
            >
              View Library
            </ActionButton>
            <ActionButton 
              variant="secondary" 
              icon="👤"
              onClick={() => {
                console.log('Navigating to profile');
                navigate('/student/profile');
              }}
            >
              View Profile
            </ActionButton>
          </ActionsGrid>
        </SectionContainer>

        <SectionContainer title="Recent Activities">
          {data.activities.loading ? (
            <LoadingState message="Loading activities..." />
          ) : data.activities.error ? (
            <ErrorState 
              message={data.activities.error} 
              onRetry={() => refetch('activities')} 
            />
          ) : data.activities.list.length === 0 ? (
            <EmptyState 
              icon="📭" 
              title="No activities" 
              message="You haven't had any recent activities." 
            />
          ) : (
            <ActivityList>
              {data.activities.list.slice(0, 5).map((activity, index) => (
                <ActivityItem key={index}>
                  <ActivityIcon>
                    {activity.type === 'assignment' ? '📝' : 
                     activity.type === 'grade' ? '🏆' : 
                     activity.type === 'attendance' ? '📊' : '📢'}
                  </ActivityIcon>
                  <ActivityContent>
                    <ActivityTitle>{activity.title}</ActivityTitle>
                    <ActivityMeta>{activity.description}</ActivityMeta>
                  </ActivityContent>
                </ActivityItem>
              ))}
            </ActivityList>
          )}
        </SectionContainer>
      </>
    );
  };

  const renderAcademics = () => {
    return (
      <>
        <SectionContainer title="Assignments">
          {data.assignments.loading ? (
            <LoadingState message="Loading assignments..." />
          ) : data.assignments.error ? (
            <ErrorState 
              message={data.assignments.error} 
              onRetry={() => refetch('assignments')} 
            />
          ) : (
            <EmptyState 
              icon="📚" 
              title={`${data.assignments.count} Pending Assignments`} 
              message="You have assignments to complete." 
            />
          )}
        </SectionContainer>

        <SectionContainer title="Grades">
          {data.grades.loading ? (
            <LoadingState message="Loading grades..." />
          ) : data.grades.error ? (
            <ErrorState 
              message={data.grades.error} 
              onRetry={() => refetch('grades')} 
            />
          ) : (
            <EmptyState 
              icon="🏆" 
              title={`Latest Grade: ${data.grades.latest}`} 
              message="Your most recent grade." 
            />
          )}
        </SectionContainer>
      </>
    );
  };

  const renderActivities = () => {
    return (
      <SectionContainer title="Your Activities">
        {data.activities.loading ? (
          <LoadingState message="Loading activities..." />
        ) : data.activities.error ? (
          <ErrorState 
            message={data.activities.error} 
            onRetry={() => refetch('activities')} 
          />
        ) : data.activities.list.length === 0 ? (
          <EmptyState 
            icon="📭" 
            title="No activities" 
            message="You haven't had any activities yet." 
          />
        ) : (
          <ActivityList>
            {data.activities.list.map((activity, index) => (
              <ActivityItem key={index}>
                <ActivityIcon>
                  {activity.type === 'assignment' ? '📝' : 
                   activity.type === 'grade' ? '🏆' : 
                   activity.type === 'attendance' ? '📊' : '📢'}
                </ActivityIcon>
                <ActivityContent>
                  <ActivityTitle>{activity.title}</ActivityTitle>
                  <ActivityMeta>{activity.description}</ActivityMeta>
                </ActivityContent>
              </ActivityItem>
            ))}
          </ActivityList>
        )}
      </SectionContainer>
    );
  };

  const renderAnnouncements = () => {
    return (
      <SectionContainer title="Announcements">
        {data.announcements.loading ? (
          <LoadingState message="Loading announcements..." />
        ) : data.announcements.error ? (
          <ErrorState 
            message={data.announcements.error} 
            onRetry={() => refetch('announcements')} 
          />
        ) : data.announcements.list.length === 0 ? (
          <EmptyState 
            icon="📢" 
            title="No announcements" 
            message="There are no new announcements." 
          />
        ) : (
          <ActivityList>
            {data.announcements.list.map((announcement, index) => (
              <ActivityItem key={index}>
                <ActivityIcon>📢</ActivityIcon>
                <ActivityContent>
                  <ActivityTitle>{announcement.title}</ActivityTitle>
                  <ActivityMeta>{announcement.content}</ActivityMeta>
                </ActivityContent>
              </ActivityItem>
            ))}
          </ActivityList>
        )}
      </SectionContainer>
    );
  };

  const handleMenuClick = (menuId) => {
    setSelectedMenu(menuId);
    navigate(`/student?page=${menuId}`);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'academics':
        return renderAcademics();
      case 'activities':
        return renderActivities();
      case 'announcements':
        return renderAnnouncements();
      default:
        return renderOverview();
    }
  };

  return (
    <>
      <ModernNavbar />
      <Container>
        <Header>
          <HeaderLeft>
            <Title>Student Dashboard</Title>
            <Subtitle>Welcome back, {profileData?.firstName || 'Student'}</Subtitle>
          </HeaderLeft>
          <HeaderRight>
            <StudentInfo>Student ID: {profileData?.studentId || 'N/A'}</StudentInfo>
            <StudentInfo>Class: {profileData?.class || 'N/A'}</StudentInfo>
            <StudentName>{profileData?.firstName} {profileData?.lastName}</StudentName>
          </HeaderRight>
        </Header>

        {selectedMenu === "home" && (
          <>
            <StatsGrid>
              <StatCard 
                value={data.assignments.loading ? '...' : data.assignments.count} 
                label="Assignments" 
                icon="📝" 
                loading={data.assignments.loading}
              />
              <StatCard 
                value={data.attendance.loading ? '...' : `${data.attendance.percentage}%`} 
                label="Attendance" 
                icon="📊" 
                loading={data.attendance.loading}
              />
              <StatCard 
                value={data.grades.loading ? '...' : data.grades.latest} 
                label="Grade" 
                icon="🏆" 
                loading={data.grades.loading}
              />
              <StatCard 
                value={data.libraryBooks.loading ? '...' : data.libraryBooks.count} 
                label="Library Books" 
                icon="📚" 
                loading={data.libraryBooks.loading}
              />
            </StatsGrid>

            <TabNavigation 
              tabs={TABS} 
              activeTab={activeTab} 
              onChangeTab={setActiveTab} 
            />
          </>
        )}

        {selectedMenu === "home" ? renderTabContent() : renderContent()}
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default FunctionalHome;
