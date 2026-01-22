import React, { useEffect, useState } from 'react';
import ModernNavbar from '../../components/UI/ModernNavbar';
import { toast, Toaster } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { setUserData } from '../../redux/actions';
import axiosWrapper from '../../utils/AxiosWrapper';
import DashboardCard from '../../components/UI/DashboardCard';
import SectionContainer from '../../components/UI/SectionContainer';
import LoadingState from '../../components/UI/LoadingState';
import ErrorState from '../../components/UI/ErrorState';
import ActionButton from '../../components/UI/ActionButton';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 32px;
`;

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 32px;
  margin-bottom: 32px;
`;

const ProfileCard = styled(DashboardCard)`
  text-align: center;
  padding: 32px;
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 700;
  margin: 0 auto 24px;
`;

const ProfileName = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
`;

const ProfileInfo = styled.div`
  color: #666;
  margin-bottom: 16px;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
`;

const InfoCard = styled(DashboardCard)`
  padding: 24px;
`;

const InfoTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 2px solid #4a90e2;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const InfoLabel = styled.span`
  font-size: 0.875rem;
  color: #666;
  font-weight: 500;
`;

const InfoValue = styled.span`
  font-size: 0.875rem;
  color: #333;
  font-weight: 600;
`;

const StudentProfile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const dispatch = useDispatch();
  const userToken = localStorage.getItem("userToken");

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      setError(null);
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
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (updatedData) => {
    try {
      toast.loading('Updating profile...');
      const response = await axiosWrapper.patch(`/student/update-profile`, updatedData, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      if (response.data.success) {
        setProfileData(response.data.data);
        toast.success('Profile updated successfully!');
        setEditing(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  if (loading) {
    return (
      <>
        <ModernNavbar />
        <Container>
          <LoadingState message="Loading profile..." />
        </Container>
        <Toaster position="bottom-center" />
      </>
    );
  }

  if (error) {
    return (
      <>
        <ModernNavbar />
        <Container>
          <ErrorState message={error} onRetry={fetchProfileData} />
        </Container>
        <Toaster position="bottom-center" />
      </>
    );
  }

  return (
    <>
      <ModernNavbar />
      <Container>
        <Title>My Profile</Title>
        
        <ProfileGrid>
          <ProfileCard>
            <Avatar>
              {profileData?.firstName?.charAt(0)}{profileData?.lastName?.charAt(0)}
            </Avatar>
            <ProfileName>
              {profileData?.firstName} {profileData?.lastName}
            </ProfileName>
            <ProfileInfo>
              <div>Student ID: {profileData?.studentId}</div>
              <div>Class: {profileData?.class}</div>
              <div>Section: {profileData?.section}</div>
            </ProfileInfo>
            <ActionButton 
              variant="primary" 
              onClick={() => setEditing(!editing)}
              style={{ width: '100%' }}
            >
              {editing ? 'Cancel' : 'Edit Profile'}
            </ActionButton>
          </ProfileCard>

          <div>
            <InfoGrid>
              <InfoCard>
                <InfoTitle>Personal Information</InfoTitle>
                <InfoRow>
                  <InfoLabel>Full Name</InfoLabel>
                  <InfoValue>{profileData?.firstName} {profileData?.lastName}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Email</InfoLabel>
                  <InfoValue>{profileData?.email}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Phone</InfoLabel>
                  <InfoValue>{profileData?.phone || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Date of Birth</InfoLabel>
                  <InfoValue>{profileData?.dateOfBirth ? new Date(profileData.dateOfBirth).toLocaleDateString() : 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Gender</InfoLabel>
                  <InfoValue>{profileData?.gender || 'N/A'}</InfoValue>
                </InfoRow>
              </InfoCard>

              <InfoCard>
                <InfoTitle>Academic Information</InfoTitle>
                <InfoRow>
                  <InfoLabel>Student ID</InfoLabel>
                  <InfoValue>{profileData?.studentId}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Class</InfoLabel>
                  <InfoValue>{profileData?.class}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Section</InfoLabel>
                  <InfoValue>{profileData?.section}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Roll Number</InfoLabel>
                  <InfoValue>{profileData?.rollNumber || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Academic Year</InfoLabel>
                  <InfoValue>{profileData?.academicYear || 'N/A'}</InfoValue>
                </InfoRow>
              </InfoCard>

              <InfoCard>
                <InfoTitle>Parent/Guardian Information</InfoTitle>
                <InfoRow>
                  <InfoLabel>Father's Name</InfoLabel>
                  <InfoValue>{profileData?.fatherName || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Mother's Name</InfoLabel>
                  <InfoValue>{profileData?.motherName || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Guardian Phone</InfoLabel>
                  <InfoValue>{profileData?.guardianPhone || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Emergency Contact</InfoLabel>
                  <InfoValue>{profileData?.emergencyContact || 'N/A'}</InfoValue>
                </InfoRow>
              </InfoCard>

              <InfoCard>
                <InfoTitle>Address Information</InfoTitle>
                <InfoRow>
                  <InfoLabel>Address</InfoLabel>
                  <InfoValue>{profileData?.address || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>City</InfoLabel>
                  <InfoValue>{profileData?.city || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>State</InfoLabel>
                  <InfoValue>{profileData?.state || 'N/A'}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Pincode</InfoLabel>
                  <InfoValue>{profileData?.pincode || 'N/A'}</InfoValue>
                </InfoRow>
              </InfoCard>
            </InfoGrid>
          </div>
        </ProfileGrid>
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default StudentProfile;
