import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { toast, Toaster } from "react-hot-toast";
import Notice from "../Notice";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Timetable from "./Timetable";
import Material from "./Material";
import Profile from "./Profile";
import Exam from "../Exam";
import ViewMarks from "./ViewMarks";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardCard from "../../components/UI/DashboardCard";
import StatCard from "../../components/UI/StatCard";
import ActionButton from "../../components/UI/ActionButton";
import SectionContainer from "../../components/UI/SectionContainer";
import TabNavigation from "../../components/UI/TabNavigation";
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
`;

const Subtitle = styled.p`
  font-size: 1.125rem;
  color: #666;
  margin: 0;
`;

const HeaderRight = styled.div`
  text-align: right;
`;

const StudentInfo = styled.div`
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 4px;
`;

const StudentName = styled.div`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1a1a1a;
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
`;

const ActivityMeta = styled.div`
  font-size: 0.875rem;
  color: #666;
`;

const MENU_ITEMS = [
  { id: "home", label: "Overview", component: null },
  { id: "academics", label: "Academics", component: null },
  { id: "activities", label: "Activities", component: null },
  { id: "announcements", label: "Announcements", component: Notice },
  { id: "timetable", label: "Timetable", component: Timetable },
  { id: "material", label: "Material", component: Material },
  { id: "exam", label: "Exam", component: Exam },
  { id: "marks", label: "Marks", component: ViewMarks },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "academics", label: "Academics" },
  { id: "activities", label: "Activities" },
  { id: "announcements", label: "Announcements" },
];

const Home = () => {
  const [selectedMenu, setSelectedMenu] = useState("home");
  const [activeTab, setActiveTab] = useState("overview");
  const [profileData, setProfileData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");
  const location = useLocation();
  const navigate = useNavigate();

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

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div>Loading...</div>
        </div>
      );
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
            <ActionButton variant="primary" icon="📊">
              View Attendance
            </ActionButton>
            <ActionButton variant="success" icon="📝">
              View Exams
            </ActionButton>
            <ActionButton variant="warning" icon="📚">
              View Assignments
            </ActionButton>
            <ActionButton variant="info" icon="📈">
              View Performance
            </ActionButton>
            <ActionButton variant="secondary" icon="🏆">
              View Grades
            </ActionButton>
            <ActionButton variant="primary" icon="📖">
              View Library
            </ActionButton>
            <ActionButton variant="info" icon="📓" onClick={() => navigate('/journal')}>
              My Journal
            </ActionButton>
          </ActionsGrid>
        </SectionContainer>

        <SectionContainer title="Recent Activities">
          <ActivityList>
            <ActivityItem>
              <ActivityIcon>📚</ActivityIcon>
              <ActivityContent>
                <ActivityTitle>New assignment posted</ActivityTitle>
                <ActivityMeta>Mathematics - Due in 3 days</ActivityMeta>
              </ActivityContent>
            </ActivityItem>
            <ActivityItem>
              <ActivityIcon>📊</ActivityIcon>
              <ActivityContent>
                <ActivityTitle>Attendance updated</ActivityTitle>
                <ActivityMeta>Present in 8 out of 10 classes this week</ActivityMeta>
              </ActivityContent>
            </ActivityItem>
            <ActivityItem>
              <ActivityIcon>📝</ActivityIcon>
              <ActivityContent>
                <ActivityTitle>Exam results published</ActivityTitle>
                <ActivityMeta>Physics midterm scores available</ActivityMeta>
              </ActivityContent>
            </ActivityItem>
          </ActivityList>
        </SectionContainer>
      </>
    );
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const pathMenuId = urlParams.get("page") || "home";
    const validMenu = MENU_ITEMS.find((item) => item.id === pathMenuId);
    setSelectedMenu(validMenu ? validMenu.id : "home");
  }, [location.pathname]);

  const handleMenuClick = (menuId) => {
    setSelectedMenu(menuId);
    navigate(`/student?page=${menuId}`);
  };

  return (
    <>
      <Navbar />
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
              <StatCard value="12" label="Assignments" icon="📝" />
              <StatCard value="95%" label="Attendance" icon="📊" />
              <StatCard value="A+" label="Grade" icon="🏆" />
              <StatCard value="8" label="Library Books" icon="📚" />
            </StatsGrid>

            <TabNavigation 
              tabs={TABS} 
              activeTab={activeTab} 
              onChangeTab={setActiveTab} 
            />
          </>
        )}

        {renderContent()}
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Home;
