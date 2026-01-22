import React, { useEffect, useState } from "react";
import ModernNavbar from "../../components/UI/ModernNavbar";
import { toast, Toaster } from "react-hot-toast";
import Notice from "../Notice";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/actions";
import axiosWrapper from "../../utils/AxiosWrapper";
import Profile from "./Profile";
import Timetable from "./Timetable";
import Material from "./Material";
import Exam from "../Exam";
import Attendance from "./Attendance";
import StudentFinder from "./StudentFinder";
import Marks from "./AddMarks";
import Assignments from "./Assignments";
import Results from "./Results";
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
  { id: "timetable", label: "Timetable", component: Timetable },
  { id: "material", label: "Material", component: Material },
  { id: "assignments", label: "Assignments", component: Assignments },
  { id: "attendance", label: "Attendance", component: Attendance },
  { id: "student info", label: "Student Info", component: StudentFinder },
  { id: "marks", label: "Marks", component: Marks },
  { id: "results", label: "Results", component: Results },
  { id: "notice", label: "Notices", component: Notice },
  { id: "exam", label: "Exams", component: Exam },
];

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "teaching", label: "Teaching" },
  { id: "students", label: "Students" },
  { id: "resources", label: "Resources" },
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
  }, [dispatch, userToken]);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const pathMenuId = urlParams.get("page") || "home";
    const validMenu = MENU_ITEMS.find((item) => item.id === pathMenuId);
    setSelectedMenu(validMenu ? validMenu.id : "home");
  }, [location.search]); // Changed from location.pathname to location.search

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
            <ActionButton 
              variant="primary" 
              icon="📅"
              onClick={() => {
                console.log('Navigating to timetable');
                navigate('/faculty?page=timetable');
              }}
            >
              View Timetable
            </ActionButton>
            <ActionButton 
              variant="success" 
              icon="📚"
              onClick={() => {
                console.log('Navigating to materials');
                navigate('/faculty?page=material');
              }}
            >
              Manage Materials
            </ActionButton>
            <ActionButton 
              variant="warning" 
              icon="📝"
              onClick={() => {
                console.log('Navigating to assignments');
                navigate('/faculty?page=assignments');
              }}
            >
              Manage Assignments
            </ActionButton>
            <ActionButton 
              variant="info" 
              icon="📊"
              onClick={() => {
                console.log('Navigating to attendance');
                navigate('/faculty?page=attendance');
              }}
            >
              View Attendance
            </ActionButton>
            <ActionButton 
              variant="secondary" 
              icon="📈"
              onClick={() => {
                console.log('Navigating to results');
                navigate('/faculty?page=results');
              }}
            >
              View Results
            </ActionButton>
            <ActionButton 
              variant="primary" 
              icon="📢"
              onClick={() => {
                console.log('Navigating to notices');
                navigate('/faculty?page=notice');
              }}
            >
              Post Notice
            </ActionButton>
            <ActionButton 
              variant="info" 
              icon="📓"
              onClick={() => navigate('/journal')}
            >
              My Journal
            </ActionButton>
          </ActionsGrid>
        </SectionContainer>

        <SectionContainer title="Teaching Overview">
          <StatsGrid>
            <StatCard value="6" label="Classes" icon="📚" />
            <StatCard value="180" label="Students" icon="👥" />
            <StatCard value="24" label="Assignments" icon="📝" />
            <StatCard value="92%" label="Attendance" icon="📊" />
          </StatsGrid>
        </SectionContainer>
      </>
    );
  };

  const handleMenuClick = (menuId) => {
    setSelectedMenu(menuId);
    navigate(`/faculty?page=${menuId}`);
  };

  return (
    <>
      <ModernNavbar />
      <Container>
        <Header>
          <div>
            <Title>Faculty Dashboard</Title>
            <Subtitle>Manage your teaching activities efficiently</Subtitle>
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
