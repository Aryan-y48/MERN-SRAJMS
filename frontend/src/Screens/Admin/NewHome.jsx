import React, { useEffect, useState } from "react";
import ModernNavbar from "../../components/UI/ModernNavbar";
import { toast, Toaster } from "react-hot-toast";
import Notice from "../Notice";
import Student from "./Student";
import Faculty from "./Faculty";
import Subjects from "./Subject";
import Admin from "./Admin";
import Branch from "./Branch";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Profile from "./Profile";
import Exam from "../Exam";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardCard from "../../components/UI/DashboardCard";
import StatCard from "../../components/UI/StatCard";
import ActionButton from "../../components/UI/ActionButton";
import SectionContainer from "../../components/UI/SectionContainer";
import TabNavigation from "../../components/UI/TabNavigation";
import { useRecordsData } from "../../hooks/useSystemData";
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

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 32px;
  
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

const MENU_ITEMS = [
  { id: "home", label: "Overview", component: Profile },
  { id: "student", label: "Students", component: Student },
  { id: "faculty", label: "Faculty", component: Faculty },
  { id: "branch", label: "Branches", component: Branch },
  { id: "notice", label: "Notices", component: Notice },
  { id: "exam", label: "Exams", component: Exam },
  { id: "subjects", label: "Subjects", component: Subjects },
  { id: "admin", label: "Admins", component: Admin },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "academics", label: "Academics" },
  { id: "management", label: "Management" },
  { id: "reports", label: "Reports" },
];

const Home = () => {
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
  }, [dispatch, userToken]);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const pathMenuId = urlParams.get("page") || "home";
    console.log('Admin useEffect - pathMenuId:', pathMenuId, 'location.search:', location.search);
    const validMenu = MENU_ITEMS.find((item) => item.id === pathMenuId);
    console.log('Admin useEffect - validMenu:', validMenu);
    setSelectedMenu(validMenu ? validMenu.id : "home");
  }, [location.search]); // Changed from location.pathname to location.search

  // Use the custom hook to fetch records data
  const { data: systemData, refetch: refetchSystemData } = useRecordsData();

  const renderContent = () => {
    console.log('Admin renderContent - selectedMenu:', selectedMenu);
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div>Loading...</div>
        </div>
      );
    }

    if (selectedMenu === "home") {
      console.log('Admin renderContent - rendering overview');
      return renderOverview();
    }

    const MenuItem = MENU_ITEMS.find((item) => item.id === selectedMenu)?.component;
    console.log('Admin renderContent - MenuItem:', MenuItem);
    return MenuItem && <MenuItem />;
  };

  const renderOverview = () => {
    return (
      <>
        <SectionContainer title="Quick Actions">
          <ActionsGrid>
            <ActionButton 
              variant="primary" 
              icon="👥"
              onClick={() => {
                console.log('Navigating to students');
                navigate('/admin?page=student');
              }}
            >
              Manage Students
            </ActionButton>
            <ActionButton 
              variant="success" 
              icon="👨‍🏫"
              onClick={() => {
                console.log('Navigating to faculty');
                navigate('/admin?page=faculty');
              }}
            >
              Manage Faculty
            </ActionButton>
            <ActionButton 
              variant="warning" 
              icon="🌿"
              onClick={() => {
                console.log('Navigating to branches');
                navigate('/admin?page=branch');
              }}
            >
              Manage Branches
            </ActionButton>
            <ActionButton 
              variant="info" 
              icon="📚"
              onClick={() => {
                console.log('Navigating to subjects');
                navigate('/admin?page=subjects');
              }}
            >
              Manage Subjects
            </ActionButton>
            <ActionButton 
              variant="secondary" 
              icon="📢"
              onClick={() => {
                console.log('Navigating to notices');
                navigate('/admin?page=notice');
              }}
            >
              Create Notice
            </ActionButton>
            <ActionButton 
              variant="primary" 
              icon="📝"
              onClick={() => {
                console.log('Navigating to exams');
                navigate('/admin?page=exam');
              }}
            >
              Schedule Exams
            </ActionButton>
          </ActionsGrid>
        </SectionContainer>

        <SectionContainer 
          title="Student Records System Overview" 
          rightContent={
            <ActionButton 
              variant="secondary" 
              icon="🔄"
              onClick={() => refetchSystemData()}
            >
              Refresh
            </ActionButton>
          }
        >
          <StatsGrid>
            <StatCard 
              value={systemData.totalStudents.loading ? '...' : systemData.totalStudents.count} 
              label="Total Students" 
              icon="👥" 
              loading={systemData.totalStudents.loading}
            />
            <StatCard 
              value={systemData.totalFaculty.loading ? '...' : systemData.totalFaculty.count} 
              label="Total Faculty" 
              icon="👨‍🏫" 
              loading={systemData.totalFaculty.loading}
            />
            <StatCard 
              value={systemData.totalBranches.loading ? '...' : systemData.totalBranches.count} 
              label="Branches" 
              icon="🌿" 
              loading={systemData.totalBranches.loading}
            />
            <StatCard 
              value={systemData.activeNotices.loading ? '...' : systemData.activeNotices.count} 
              label="Active Notices" 
              icon="📢" 
              loading={systemData.activeNotices.loading}
            />
            <StatCard 
              value={systemData.totalSubjects.loading ? '...' : systemData.totalSubjects.count} 
              label="Subjects" 
              icon="📚" 
              loading={systemData.totalSubjects.loading}
            />
            <StatCard 
              value={systemData.totalAdmins.loading ? '...' : systemData.totalAdmins.count} 
              label="Admin Users" 
              icon="👤" 
              loading={systemData.totalAdmins.loading}
            />
          </StatsGrid>
        </SectionContainer>
      </>
    );
  };

  const handleMenuClick = (menuId) => {
    console.log('Admin handleMenuClick called with:', menuId);
    setSelectedMenu(menuId);
    navigate(`/admin?page=${menuId}`);
  };

  return (
    <>
      <ModernNavbar />
      <Container>
        <Header>
          <div>
            <Title>Admin Dashboard</Title>
            <Subtitle>Manage your educational institution efficiently</Subtitle>
          </div>
        </Header>

        {selectedMenu === "home" && (
          <TabNavigation 
            tabs={TABS} 
            activeTab={activeTab} 
            onChangeTab={setActiveTab} 
          />
        )}

        {renderContent()}
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Home;
