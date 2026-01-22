import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import axiosWrapper from "../../utils/AxiosWrapper";
import FormField from "../../components/UI/FormField";
import styled from 'styled-components';
import { FiCalendar, FiCheckCircle, FiXCircle, FiClock, FiUsers, FiTrendingUp, FiSearch, FiFilter, FiDownload, FiEdit2, FiAlertCircle } from 'react-icons/fi';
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
} from '../../components/UI/ModernPageLayout';

const SearchContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SearchInput = styled.div`
  flex: 1;
  min-width: 250px;
`;

const FilterSelect = styled.div`
  min-width: 150px;
`;

const AttendanceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const AttendanceCard = styled.div`
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  border: 1px solid #e5e7eb;
  position: relative;
  overflow: hidden;
  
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
  
  ${props => props.attendanceRate >= 90 && `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #10b981, #059669);
    }
  `}
  
  ${props => props.attendanceRate >= 70 && props.attendanceRate < 90 && `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #3b82f6, #2563eb);
    }
  `}
  
  ${props => props.attendanceRate < 70 && `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #ef4444, #dc2626);
    }
  `}
`;

const AttendanceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  gap: 1rem;
`;

const StudentName = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  line-height: 1.4;
  flex: 1;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const AttendanceMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

const AttendanceDate = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #6b7280;
  
  .dark & {
    color: #9ca3af;
  }
`;

const AttendanceRate = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
  line-height: 1;
  
  .dark & {
    color: #f3f4f6;
  }
  
  ${props => {
    if (props.rate >= 90) {
      return `
        color: #10b981;
        .dark & {
          color: #34d399;
        }
      `;
    } else if (props.rate >= 70) {
      return `
        color: #3b82f6;
        .dark & {
          color: #60a5fa;
        }
      `;
    } else {
      return `
        color: #ef4444;
        .dark & {
          color: #f87171;
        }
      `;
    }
  }}
`;

const ProgressContainer = styled.div`
  margin-top: 1rem;
`;

const ProgressLabel = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
  
  .dark & {
    color: #9ca3af;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 9999px;
  overflow: hidden;
  
  .dark & {
    background: #374151;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  border-radius: 9999px;
  transition: width 0.3s ease;
  
  ${props => {
    if (props.rate >= 90) {
      return `
        background: linear-gradient(90deg, #10b981, #059669);
      `;
    } else if (props.rate >= 70) {
      return `
        background: linear-gradient(90deg, #3b82f6, #2563eb);
      `;
    } else {
      return `
        background: linear-gradient(90deg, #ef4444, #dc2626);
      `;
    }
  }}
`;

const AttendanceDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const DetailLabel = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  
  .dark & {
    color: #9ca3af;
  }
`;

const DetailValue = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
`;

const FacultyAttendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSubject, setFilterSubject] = useState("all");
  const userToken = localStorage.getItem("userToken");

  useEffect(() => {
    fetchAttendanceData();
  }, []);

  const fetchAttendanceData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const userToken = localStorage.getItem("userToken");
      
      if (!userToken) {
        console.error('No user token found!');
        setError('No authentication token found');
        toast.error('Please login to access attendance data');
        return;
      }
      
      console.log('=== FETCHING ATTENDANCE DATA ===');
      console.log('User token found:', userToken ? 'YES' : 'NO');
      
      // Test the simple test endpoint first
      console.log('Making API call to: /attendance/test');
      
      const testResponse = await axiosWrapper.get("/attendance/test", {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      
      console.log('Test Response:', testResponse);
      console.log('Test Response Data:', testResponse.data);
      
      if (testResponse.status !== 200) {
        console.error('Test endpoint failed!');
        setError('Backend API test failed');
        return;
      }
      
      // Now try the actual attendance endpoint
      console.log('Making API call to: /attendance/faculty');
      
      const response = await axiosWrapper.get("/attendance/faculty", {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      console.log('Raw API Response:', response);
      console.log('Response Status:', response.status);
      console.log('Response Data:', response.data);
      console.log('Response Type:', typeof response.data);
      
      // Check if we got any data at all
      if (!response.data) {
        console.error('No data in response!');
        setError('No data received from server');
        return;
      }
      
      // Try to access the data in different ways
      let attendanceArray = [];
      
      if (Array.isArray(response.data)) {
        console.log('Response data is an array');
        attendanceArray = response.data;
      } else if (response.data && response.data.data && Array.isArray(response.data.data)) {
        console.log('Response.data.data is an array');
        attendanceArray = response.data.data;
      } else if (response.data && response.data.data && response.data.data.data && Array.isArray(response.data.data.data)) {
        console.log('response.data.data.data is an array');
        attendanceArray = response.data.data.data;
      } else {
        console.error('Unexpected response structure!');
        console.log('Response structure:', JSON.stringify(response.data, null, 2));
      }
      
      console.log('Attendance array length:', attendanceArray.length);
      
      if (attendanceArray.length === 0) {
        console.log('No attendance data found, using mock data');
        setAttendanceData([]);
        return;
      }
      
      // Log the first student to see its structure
      console.log('First student data:', JSON.stringify(attendanceArray[0], null, 2));
      
      // Simple transformation with better error handling
      const attendanceData = attendanceArray.map((student, index) => {
        try {
          const id = student.id || student._id || `student-${index}`;
          const firstName = student.firstName || student.name?.split(' ')[0] || 'Unknown';
          const lastName = student.lastName || student.name?.split(' ').slice(1).join(' ') || '';
          const studentName = firstName && lastName ? `${firstName} ${lastName}` : firstName;
          
          return {
            id,
            studentName,
            studentId: student.studentId || student.rollNumber || student.enrollmentNo?.toString() || id,
            subject: student.subject || 'General',
            totalClasses: student.totalClasses || 0,
            presentClasses: student.presentClasses || 0,
            absentClasses: student.absentClasses || 0,
            lateClasses: student.lateClasses || 0,
            attendanceRate: student.attendanceRate || 0,
            lastUpdated: student.lastUpdated || student.date || new Date().toISOString().split('T')[0]
          };
        } catch (error) {
          console.error(`Error processing student at index ${index}:`, error);
          console.error('Student data:', student);
          return {
            id: `error-${index}`,
            studentName: 'Error Processing Student',
            studentId: 'ERROR',
            subject: 'General',
            totalClasses: 0,
            presentClasses: 0,
            absentClasses: 0,
            lateClasses: 0,
            attendanceRate: 0,
            lastUpdated: new Date().toISOString().split('T')[0]
          };
        }
      });
      
      console.log('Successfully transformed', attendanceData.length, 'students');
      setAttendanceData(attendanceData);
      
    } catch (error) {
      console.error('=== FETCH ATTENDANCE ERROR ===');
      console.error('Error details:', error);
      console.error('Error response:', error.response);
      console.error('Error response data:', error.response.data);
      console.error('Error response data message:', error.response.data?.message);
      console.error('Error status:', error.response?.status);
      console.error('Error status text:', error.response?.statusText);
      
      setError('Failed to fetch attendance data');
      
      // Show more detailed error to user
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error';
      console.log('Showing error message to user:', errorMessage);
      toast.error('Error loading attendance data: ' + errorMessage);
      
      // Fallback to mock data on error
      console.log('Using mock data due to error');
      const mockData = [
        {
          id: 1,
          studentName: "John Smith",
          studentId: "STU001",
          subject: "Mathematics",
          totalClasses: 30,
          presentClasses: 28,
          absentClasses: 2,
          lateClasses: 0,
          attendanceRate: 93,
          lastUpdated: "2024-01-15"
        },
        {
          id: 2,
          studentName: "Emily Johnson",
          studentId: "STU002",
          subject: "Physics",
          totalClasses: 30,
          presentClasses: 25,
          absentClasses: 3,
          lateClasses: 2,
          attendanceRate: 83,
          lastUpdated: "2024-01-15"
        }
      ];
      
      setAttendanceData(mockData);
    } finally {
      setLoading(false);
      console.log('=== FETCH ATTENDANCE COMPLETED ===');
    }
  };

  const getStats = () => {
    const total = attendanceData.length;
    const averageRate = total > 0 ? Math.round(attendanceData.reduce((sum, student) => sum + student.attendanceRate, 0) / total) : 0;
    const excellent = attendanceData.filter(s => s.attendanceRate >= 90).length;
    const needsAttention = attendanceData.filter(s => s.attendanceRate < 70).length;

    return { total, averageRate, excellent, needsAttention };
  };

  const stats = getStats();

  const filteredData = attendanceData.filter(student => {
    const matchesSearch = student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSubject === "all" || student.subject === filterSubject;
    return matchesSearch && matchesFilter;
  });

  const handleExport = () => {
    toast.success('Exporting attendance data...');
    // Implement export logic here
  };

  const handleMarkAttendance = async (studentId, status) => {
    try {
      console.log('=== MARKING ATTENDANCE ===');
      console.log('Student ID:', studentId);
      console.log('Student ID type:', typeof studentId);
      console.log('Status:', status);
      console.log('Subject:', filterSubject === 'all' ? 'General' : filterSubject);
      
      // Ensure studentId is a string and not a DOM element
      if (!studentId || typeof studentId === 'object') {
        console.error('Invalid student ID:', studentId);
        toast.error('Invalid student ID');
        return;
      }
      
      const userToken = localStorage.getItem("userToken");
      
      if (!userToken) {
        console.error('No user token found for marking attendance');
        toast.error('Please login to mark attendance');
        return;
      }
      
      console.log('Making API call to: /attendance/mark');
      
      const requestData = {
        studentId: String(studentId), // Ensure it's a string
        status: status, // 'present', 'absent', 'late'
        date: new Date().toISOString().split('T')[0],
        subject: filterSubject === 'all' ? 'General' : filterSubject
      };
      
      console.log('Request data:', requestData);
      
      const response = await axiosWrapper.post("/attendance/mark", requestData, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      console.log('Mark attendance response:', response);
      console.log('Mark attendance response data:', response.data);

      if (response.data && response.data.success) {
        toast.success(`Attendance marked as ${status}`);
        fetchAttendanceData(); // Refresh the attendance data
      } else {
        console.error('Mark attendance failed:', response.data);
        toast.error(response.data?.message || "Failed to mark attendance");
      }
    } catch (error) {
      console.error('=== MARK ATTENDANCE ERROR ===');
      console.error('Error details:', error);
      console.error('Error response:', error.response);
      console.error('Error response data:', error.response?.data);
      console.error('Error status:', error.response?.status);
      
      // Check for circular reference error
      if (error.message && error.message.includes('circular structure')) {
        console.error('Circular reference detected in request data');
        toast.error('Error: Invalid data format sent to server');
      } else {
        const errorMessage = error.response?.data?.message || error.message || 'Unknown error';
        console.log('Showing error message to user:', errorMessage);
        toast.error('Error marking attendance: ' + errorMessage);
      }
    }
  };

  if (loading) {
    return (
      <ModernPageLayout title="Class Attendance" subtitle="Monitor and manage student attendance">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading attendance data...
        </div>
      </ModernPageLayout>
    );
  }

  if (error) {
    return (
      <ModernPageLayout title="Class Attendance" subtitle="Monitor and manage student attendance">
        <EmptyState>
          <EmptyStateIcon>❌</EmptyStateIcon>
          <EmptyStateText>
            {error}. Please try again later.
          </EmptyStateText>
          <ActionButton 
            variant="primary" 
            onClick={fetchAttendanceData}
            style={{ marginTop: '1rem' }}
          >
            Retry
          </ActionButton>
        </EmptyState>
      </ModernPageLayout>
    );
  }

  return (
    <ModernPageLayout
      title="Class Attendance"
      subtitle="Monitor and manage student attendance"
      extraActions={
        <>
          <ActionButton 
            variant="primary" 
            onClick={handleMarkAttendance}
            aria-label="Mark attendance"
          >
            <FiCheckCircle /> Mark Attendance
          </ActionButton>
          <ActionButton 
            variant="secondary" 
            onClick={handleExport}
            aria-label="Export attendance data"
          >
            <FiDownload /> Export
          </ActionButton>
        </>
      }
      stats={[
        {
          variant: 'total',
          icon: <FiUsers />,
          value: stats.total,
          label: 'Total Students'
        },
        {
          variant: 'rate',
          icon: <FiTrendingUp />,
          value: `${stats.averageRate}%`,
          label: 'Average Rate'
        },
        {
          variant: 'completed',
          icon: <FiCheckCircle />,
          value: stats.excellent,
          label: 'Excellent (90%+)'
        },
        {
          variant: 'pending',
          icon: <FiAlertCircle />,
          value: stats.needsAttention,
          label: 'Needs Attention'
        }
      ]}
    >
      <SearchContainer>
        <SearchInput>
          <FormField
            type="text"
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<FiSearch />}
          />
        </SearchInput>
        <FilterSelect>
          <FormField
            type="select"
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            icon={<FiFilter />}
          >
            <option value="all">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="English">English</option>
            <option value="Computer Science">Computer Science</option>
          </FormField>
        </FilterSelect>
      </SearchContainer>

      {filteredData.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>📊</EmptyStateIcon>
          <EmptyStateText>
            {attendanceData.length === 0 
              ? "No attendance records found. Start marking attendance to see student data here."
              : "No students match your search criteria."
            }
          </EmptyStateText>
        </EmptyState>
      ) : (
        <AttendanceGrid>
          {filteredData.map((student) => (
            <AttendanceCard key={student.id} attendanceRate={student.attendanceRate}>
              <AttendanceHeader>
                <StudentName>{student.studentName}</StudentName>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                    {student.studentId}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                    {student.subject}
                  </div>
                </div>
              </AttendanceHeader>
              <AttendanceMeta>
                <AttendanceDate>
                  <FiCalendar />
                  Last updated: {new Date(student.lastUpdated).toLocaleDateString()}
                </AttendanceDate>
              </AttendanceMeta>
              <AttendanceRate rate={student.attendanceRate}>
                {student.attendanceRate}%
              </AttendanceRate>
              <ProgressContainer>
                <ProgressLabel>Attendance Rate</ProgressLabel>
                <ProgressBar>
                  <ProgressFill rate={student.attendanceRate} style={{ width: `${student.attendanceRate}%` }} />
                </ProgressBar>
              </ProgressContainer>
              <AttendanceDetails>
                <DetailItem>
                  <DetailLabel>Total</DetailLabel>
                  <DetailValue>{student.totalClasses}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Present</DetailLabel>
                  <DetailValue>{student.presentClasses}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Absent</DetailLabel>
                  <DetailValue>{student.absentClasses}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Late</DetailLabel>
                  <DetailValue>{student.lateClasses}</DetailValue>
                </DetailItem>
              </AttendanceDetails>
              <ActionButtons>
                <ActionButton
                  variant="success"
                  onClick={() => handleMarkAttendance(student.id, 'present')}
                  disabled={loading}
                  aria-label={`Mark ${student.studentName} as present`}
                >
                  <FiCheckCircle /> Present
                </ActionButton>
                <ActionButton
                  variant="warning"
                  onClick={() => handleMarkAttendance(student.id, 'late')}
                  disabled={loading}
                  aria-label={`Mark ${student.studentName} as late`}
                >
                  <FiClock /> Late
                </ActionButton>
                <ActionButton
                  variant="danger"
                  onClick={() => handleMarkAttendance(student.id, 'absent')}
                  disabled={loading}
                  aria-label={`Mark ${student.studentName} as absent`}
                >
                  <FiXCircle /> Absent
                </ActionButton>
                <ActionButton
                  variant="info"
                  onClick={() => toast.success(`Viewing ${student.studentName}'s details`)}
                  aria-label={`View ${student.studentName}'s details`}
                >
                  <FiCalendar /> View Details
                </ActionButton>
              </ActionButtons>
            </AttendanceCard>
          ))}
        </AttendanceGrid>
      )}
      <Toaster />
    </ModernPageLayout>
  );
};

export default FacultyAttendance;
