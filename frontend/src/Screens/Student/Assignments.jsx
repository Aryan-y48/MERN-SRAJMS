import React, { useEffect, useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import styled from 'styled-components';
import { FiFileText, FiCalendar, FiClock, FiCheckCircle, FiXCircle, FiAlertCircle, FiDownload, FiEye } from 'react-icons/fi';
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

const AssignmentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const AssignmentCard = styled.div`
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
  
  ${props => props.status === 'completed' && `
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
  
  ${props => props.status === 'pending' && `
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
  
  ${props => props.status === 'overdue' && `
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

const AssignmentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  gap: 1rem;
`;

const AssignmentTitle = styled.h3`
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

const AssignmentMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

const AssignmentDate = styled.div`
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
      case 'completed':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          &:hover {
            background: linear-gradient(135deg, #059669, #047857);
          }
        `;
      case 'pending':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          &:hover {
            background: linear-gradient(135deg, #d97706, #b45309);
          }
        `;
      case 'overdue':
        return `
          background: linear-gradient(135deg, #ef4444, #dc2626);
          &:hover {
            background: linear-gradient(135deg, #dc2626, #b91c1c);
          }
        `;
      default:
        return `
          background: linear-gradient(135deg, #6b7280, #4b5563);
        `;
    }
  }}
`;

const AssignmentContent = styled.div`
  color: #374151;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  
  .dark & {
    color: #d1d5db;
  }
`;

const AssignmentDetails = styled.div`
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

const ActionButtons = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
`;

const Assignments = () => {
  const [assignmentsData, setAssignmentsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAssignmentsData();
  }, []);

  const fetchAssignmentsData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data for demonstration
      const mockData = [
        {
          id: 1,
          title: 'Mathematics Assignment - Calculus',
          subject: 'Mathematics',
          description: 'Complete exercises 1-20 from Chapter 5: Derivatives and Applications',
          dueDate: '2024-01-20',
          submittedDate: '2024-01-18',
          status: 'completed',
          grade: 'A',
          maxGrade: 'A+',
          fileUrl: '/files/math_assignment.pdf'
        },
        {
          id: 2,
          title: 'Physics Lab Report',
          subject: 'Physics',
          description: 'Write a comprehensive lab report on the pendulum experiment',
          dueDate: '2024-01-22',
          submittedDate: null,
          status: 'pending',
          grade: null,
          maxGrade: 'A+',
          fileUrl: '/files/physics_lab.pdf'
        },
        {
          id: 3,
          title: 'Chemistry Research Paper',
          subject: 'Chemistry',
          description: 'Research and write a 5-page paper on organic compounds',
          dueDate: '2024-01-15',
          submittedDate: null,
          status: 'overdue',
          grade: null,
          maxGrade: 'A+',
          fileUrl: '/files/chemistry_research.pdf'
        },
        {
          id: 4,
          title: 'English Essay',
          subject: 'English',
          description: 'Write a 1000-word essay on modern literature themes',
          dueDate: '2024-01-25',
          submittedDate: '2024-01-20',
          status: 'completed',
          grade: 'B+',
          maxGrade: 'A+',
          fileUrl: '/files/english_essay.pdf'
        }
      ];
      
      setAssignmentsData(mockData);
    } catch (err) {
      setError('Failed to fetch assignments data');
      toast.error('Error loading assignments data');
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const total = assignmentsData.length;
    const completed = assignmentsData.filter(a => a.status === 'completed').length;
    const pending = assignmentsData.filter(a => a.status === 'pending').length;
    const overdue = assignmentsData.filter(a => a.status === 'overdue').length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, overdue, completionRate };
  };

  const stats = getStats();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <FiCheckCircle />;
      case 'pending':
        return <FiClock />;
      case 'overdue':
        return <FiAlertCircle />;
      default:
        return <FiFileText />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'pending':
        return 'Pending';
      case 'overdue':
        return 'Overdue';
      default:
        return 'Unknown';
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const handleDownload = (fileUrl, title) => {
    toast.success(`Downloading ${title}...`);
    // Implement download logic here
  };

  const handleView = (assignment) => {
    toast.success(`Viewing ${assignment.title}`);
    // Implement view logic here
  };

  if (loading) {
    return (
      <ModernPageLayout title="Assignments" subtitle="View and manage your assignments">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading assignments...
        </div>
      </ModernPageLayout>
    );
  }

  if (error) {
    return (
      <ModernPageLayout title="Assignments" subtitle="View and manage your assignments">
        <EmptyState>
          <EmptyStateIcon>❌</EmptyStateIcon>
          <EmptyStateText>
            {error}. Please try again later.
          </EmptyStateText>
          <ActionButton 
            variant="primary" 
            onClick={fetchAssignmentsData}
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
      title="Assignments"
      subtitle="View and manage your assignments and deadlines"
      stats={[
        {
          variant: 'total',
          icon: <FiFileText />,
          value: stats.total,
          label: 'Total Assignments'
        },
        {
          variant: 'completed',
          icon: <FiCheckCircle />,
          value: stats.completed,
          label: 'Completed'
        },
        {
          variant: 'pending',
          icon: <FiClock />,
          value: stats.pending,
          label: 'Pending'
        },
        {
          variant: 'rate',
          icon: <FiAlertCircle />,
          value: stats.overdue,
          label: 'Overdue'
        }
      ]}
    >
      {assignmentsData.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>📝</EmptyStateIcon>
          <EmptyStateText>
            No assignments found. Your assignments will appear here once they are assigned.
          </EmptyStateText>
        </EmptyState>
      ) : (
        <AssignmentGrid>
          {assignmentsData.map((assignment) => (
            <AssignmentCard key={assignment.id} status={assignment.status}>
              <AssignmentHeader>
                <AssignmentTitle>{assignment.title}</AssignmentTitle>
                <StatusBadge status={assignment.status}>
                  {getStatusIcon(assignment.status)}
                  {getStatusText(assignment.status)}
                </StatusBadge>
              </AssignmentHeader>
              <AssignmentMeta>
                <AssignmentDate>
                  <FiCalendar />
                  Due: {new Date(assignment.dueDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </AssignmentDate>
                {assignment.submittedDate && (
                  <AssignmentDate>
                    <FiCheckCircle />
                    Submitted: {new Date(assignment.submittedDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </AssignmentDate>
                )}
              </AssignmentMeta>
              <AssignmentContent>
                {assignment.description}
              </AssignmentContent>
              <AssignmentDetails>
                <DetailItem>
                  <DetailLabel>Subject</DetailLabel>
                  <DetailValue>{assignment.subject}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Grade</DetailLabel>
                  <DetailValue>{assignment.grade || 'Not graded'}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Max Grade</DetailLabel>
                  <DetailValue>{assignment.maxGrade}</DetailValue>
                </DetailItem>
              </AssignmentDetails>
              <ActionButtons>
                <ActionButton
                  variant="primary"
                  onClick={() => handleView(assignment)}
                  aria-label={`View ${assignment.title}`}
                >
                  <FiEye /> View
                </ActionButton>
                <ActionButton
                  variant="secondary"
                  onClick={() => handleDownload(assignment.fileUrl, assignment.title)}
                  aria-label={`Download ${assignment.title}`}
                >
                  <FiDownload /> Download
                </ActionButton>
              </ActionButtons>
            </AssignmentCard>
          ))}
        </AssignmentGrid>
      )}
      <Toaster />
    </ModernPageLayout>
  );
};

export default Assignments;
