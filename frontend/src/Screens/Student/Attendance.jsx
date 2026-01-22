import React, { useEffect, useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import attendanceApi from '../../api/attendance.api';
import { useStudentData } from '../../hooks/useStudentData';
import styled from 'styled-components';
import { FiCalendar, FiCheckCircle, FiXCircle, FiClock, FiTrendingUp, FiActivity } from 'react-icons/fi';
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
  
  ${props => props.status === 'present' && `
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
  
  ${props => props.status === 'absent' && `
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
  
  ${props => props.status === 'late' && `
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #f59e0b, #d97706);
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

const AttendanceTitle = styled.h3`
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

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  color: white;
  transition: all 0.2s ease;
  
  ${props => {
    switch (props.status) {
      case 'present':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          &:hover {
            background: linear-gradient(135deg, #059669, #047857);
          }
        `;
      case 'absent':
        return `
          background: linear-gradient(135deg, #ef4444, #dc2626);
          &:hover {
            background: linear-gradient(135deg, #dc2626, #b91c1c);
          }
        `;
      case 'late':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          &:hover {
            background: linear-gradient(135deg, #d97706, #b45309);
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #6b7280, #4b5563);
        `;
    }
  }}
`;

const AttendanceContent = styled.div`
  color: #374151;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  
  .dark & {
    color: #d1d5db;
  }
`;

const AttendanceDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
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

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { studentData } = useStudentData();

  useEffect(() => {
    fetchAttendanceData();
  }, []);

  const fetchAttendanceData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data for demonstration
      const mockData = [
        {
          id: 1,
          date: '2024-01-15',
          subject: 'Mathematics',
          status: 'present',
          checkInTime: '09:00 AM',
          checkOutTime: '12:30 PM',
          duration: '3h 30m',
          notes: 'Attended all sessions'
        },
        {
          id: 2,
          date: '2024-01-14',
          subject: 'Physics',
          status: 'late',
          checkInTime: '09:15 AM',
          checkOutTime: '12:30 PM',
          duration: '3h 15m',
          notes: 'Late by 15 minutes'
        },
        {
          id: 3,
          date: '2024-01-13',
          subject: 'Chemistry',
          status: 'absent',
          checkInTime: '-',
          checkOutTime: '-',
          duration: '0h',
          notes: 'Medical leave'
        },
        {
          id: 4,
          date: '2024-01-12',
          subject: 'English',
          status: 'present',
          checkInTime: '09:00 AM',
          checkOutTime: '12:30 PM',
          duration: '3h 30m',
          notes: 'Active participation'
        }
      ];
      
      setAttendanceData(mockData);
    } catch (err) {
      setError('Failed to fetch attendance data');
      toast.error('Error loading attendance data');
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const total = attendanceData.length;
    const present = attendanceData.filter(a => a.status === 'present').length;
    const absent = attendanceData.filter(a => a.status === 'absent').length;
    const late = attendanceData.filter(a => a.status === 'late').length;
    const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

    return { total, present, absent, late, attendanceRate };
  };

  const stats = getStats();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <FiCheckCircle />;
      case 'absent':
        return <FiXCircle />;
      case 'late':
        return <FiClock />;
      default:
        return <FiActivity />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'Present';
      case 'absent':
        return 'Absent';
      case 'late':
        return 'Late';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <ModernPageLayout title="Attendance Records" subtitle="View your attendance history">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading attendance data...
        </div>
      </ModernPageLayout>
    );
  }

  if (error) {
    return (
      <ModernPageLayout title="Attendance Records" subtitle="View your attendance history">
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
      title="Attendance Records"
      subtitle="View your attendance history and statistics"
      stats={[
        {
          variant: 'total',
          icon: <FiCalendar />,
          value: stats.total,
          label: 'Total Classes'
        },
        {
          variant: 'completed',
          icon: <FiCheckCircle />,
          value: stats.present,
          label: 'Present'
        },
        {
          variant: 'pending',
          icon: <FiXCircle />,
          value: stats.absent,
          label: 'Absent'
        },
        {
          variant: 'rate',
          icon: <FiTrendingUp />,
          value: `${stats.attendanceRate}%`,
          label: 'Attendance Rate'
        }
      ]}
    >
      {attendanceData.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>📊</EmptyStateIcon>
          <EmptyStateText>
            No attendance records found. Your attendance data will appear here once classes begin.
          </EmptyStateText>
        </EmptyState>
      ) : (
        <AttendanceGrid>
          {attendanceData.map((record) => (
            <AttendanceCard key={record.id} status={record.status}>
              <AttendanceHeader>
                <AttendanceTitle>{record.subject}</AttendanceTitle>
                <StatusBadge status={record.status}>
                  {getStatusIcon(record.status)}
                  {getStatusText(record.status)}
                </StatusBadge>
              </AttendanceHeader>
              <AttendanceMeta>
                <AttendanceDate>
                  <FiCalendar />
                  {new Date(record.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </AttendanceDate>
              </AttendanceMeta>
              <AttendanceContent>
                {record.notes}
              </AttendanceContent>
              <AttendanceDetails>
                <DetailItem>
                  <DetailLabel>Check In</DetailLabel>
                  <DetailValue>{record.checkInTime}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Check Out</DetailLabel>
                  <DetailValue>{record.checkOutTime}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Duration</DetailLabel>
                  <DetailValue>{record.duration}</DetailValue>
                </DetailItem>
              </AttendanceDetails>
            </AttendanceCard>
          ))}
        </AttendanceGrid>
      )}
      <Toaster />
    </ModernPageLayout>
  );
};

export default Attendance;
