import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import axiosWrapper from "../../utils/AxiosWrapper";
import FormField from "../../components/UI/FormField";
import Modal from "../../components/UI/Modal";
import styled from 'styled-components';
import { FiFileText, FiCalendar, FiClock, FiCheckCircle, FiXCircle, FiAlertCircle, FiDownload, FiEye, FiEdit2, FiPlus, FiFilter, FiSearch } from 'react-icons/fi';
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
  
  ${props => props.status === 'active' && `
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
  
  ${props => props.status === 'upcoming' && `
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
  
  ${props => props.status === 'expired' && `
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
      case 'active':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          &:hover {
            background: linear-gradient(135deg, #059669, #047857);
          }
        `;
      case 'upcoming':
        return `
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          &:hover {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
          }
        `;
      case 'expired':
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

const FormGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
  
  .dark & {
    border-top-color: #374151;
  }
  
  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const FacultyAssignments = () => {
  const [assignmentsData, setAssignmentsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSubject, setFilterSubject] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
    dueDate: "",
    maxGrade: "100"
  });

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
          title: "Calculus Midterm Exam",
          subject: "Mathematics",
          description: "Complete exercises 1-20 from Chapter 5: Derivatives and Applications",
          dueDate: "2024-01-20",
          createdDate: "2024-01-10",
          status: "active",
          totalSubmissions: 25,
          totalStudents: 30,
          maxGrade: "100"
        },
        {
          id: 2,
          title: "Physics Lab Report",
          subject: "Physics",
          description: "Write a comprehensive lab report on the pendulum experiment",
          dueDate: "2024-01-22",
          createdDate: "2024-01-12",
          status: "active",
          totalSubmissions: 18,
          totalStudents: 30,
          maxGrade: "100"
        },
        {
          id: 3,
          title: "Chemistry Research Paper",
          subject: "Chemistry",
          description: "Research and write a 5-page paper on organic compounds",
          dueDate: "2024-01-15",
          createdDate: "2024-01-05",
          status: "expired",
          totalSubmissions: 28,
          totalStudents: 30,
          maxGrade: "100"
        },
        {
          id: 4,
          title: "English Essay Contest",
          subject: "English",
          description: "Write a 1000-word essay on modern literature themes",
          dueDate: "2024-01-25",
          createdDate: "2024-01-15",
          status: "active",
          totalSubmissions: 12,
          totalStudents: 30,
          maxGrade: "100"
        },
        {
          id: 5,
          title: "Programming Project",
          subject: "Computer Science",
          description: "Build a web application using React and Node.js",
          dueDate: "2024-02-01",
          createdDate: "2024-01-18",
          status: "upcoming",
          totalSubmissions: 0,
          totalStudents: 30,
          maxGrade: "100"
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
    const active = assignmentsData.filter(a => a.status === 'active').length;
    const upcoming = assignmentsData.filter(a => a.status === 'upcoming').length;
    const expired = assignmentsData.filter(a => a.status === 'expired').length;
    const totalSubmissions = assignmentsData.reduce((sum, a) => sum + a.totalSubmissions, 0);

    return { total, active, upcoming, expired, totalSubmissions };
  };

  const stats = getStats();

  const getStatus = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    if (due < today) return 'expired';
    if (due.toDateString() === today.toDateString()) return 'active';
    return 'upcoming';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <FiCheckCircle />;
      case 'upcoming':
        return <FiClock />;
      case 'expired':
        return <FiXCircle />;
      default:
        return <FiFileText />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'upcoming':
        return 'Upcoming';
      case 'expired':
        return 'Expired';
      default:
        return 'Unknown';
    }
  };

  const filteredData = assignmentsData.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSubject === "all" || assignment.subject === filterSubject;
    return matchesSearch && matchesFilter;
  });

  const handleCreateAssignment = async () => {
    if (!formData.title.trim() || !formData.subject.trim() || !formData.description.trim() || !formData.dueDate) {
      toast.error("All fields are required");
      return;
    }

    try {
      const newAssignment = {
        id: assignmentsData.length + 1,
        ...formData,
        createdDate: new Date().toISOString().split('T')[0],
        status: getStatus(formData.dueDate),
        totalSubmissions: 0,
        totalStudents: 30
      };

      setAssignmentsData([...assignmentsData, newAssignment]);
      toast.success("Assignment created successfully");
      setShowCreateModal(false);
      setFormData({
        title: "",
        subject: "",
        description: "",
        dueDate: "",
        maxGrade: "100"
      });
    } catch (error) {
      toast.error("Error creating assignment");
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      subject: "",
      description: "",
      dueDate: "",
      maxGrade: "100"
    });
    setShowCreateModal(false);
  };

  if (loading) {
    return (
      <ModernPageLayout title="Assignment Records" subtitle="Create and manage student assignments">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading assignments...
        </div>
      </ModernPageLayout>
    );
  }

  if (error) {
    return (
      <ModernPageLayout title="Assignment Records" subtitle="Create and manage student assignments">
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
      title="Assignment Records"
      subtitle="Create and manage student assignments"
      extraActions={
        <ActionButton 
          variant="success" 
          onClick={() => setShowCreateModal(true)}
          aria-label="Create new assignment"
        >
          <FiPlus /> Create Assignment
        </ActionButton>
      }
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
          value: stats.active,
          label: 'Active'
        },
        {
          variant: 'pending',
          icon: <FiClock />,
          value: stats.upcoming,
          label: 'Upcoming'
        },
        {
          variant: 'rate',
          icon: <FiAlertCircle />,
          value: stats.totalSubmissions,
          label: 'Total Submissions'
        }
      ]}
    >
      <SearchContainer>
        <SearchInput>
          <FormField
            type="text"
            placeholder="Search assignments..."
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
          <EmptyStateIcon>📝</EmptyStateIcon>
          <EmptyStateText>
            {assignmentsData.length === 0 
              ? "No assignments created yet. Create your first assignment to get started."
              : "No assignments match your search criteria."
            }
          </EmptyStateText>
        </EmptyState>
      ) : (
        <AssignmentGrid>
          {filteredData.map((assignment) => (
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
                <AssignmentDate>
                  <FiCheckCircle />
                  {assignment.totalSubmissions}/{assignment.totalStudents} Submitted
                </AssignmentDate>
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
                  <DetailLabel>Max Grade</DetailLabel>
                  <DetailValue>{assignment.maxGrade}</DetailValue>
                </DetailItem>
                <DetailItem>
                  <DetailLabel>Created</DetailLabel>
                  <DetailValue>{new Date(assignment.createdDate).toLocaleDateString()}</DetailValue>
                </DetailItem>
              </AssignmentDetails>
              <ActionButtons>
                <ActionButton
                  variant="info"
                  onClick={() => toast.success(`Viewing ${assignment.title} submissions`)}
                  aria-label={`View ${assignment.title} submissions`}
                >
                  <FiEye /> View Submissions
                </ActionButton>
                <ActionButton
                  variant="primary"
                  onClick={() => toast.success(`Editing ${assignment.title}`)}
                  aria-label={`Edit ${assignment.title}`}
                >
                  <FiEdit2 /> Edit
                </ActionButton>
              </ActionButtons>
            </AssignmentCard>
          ))}
        </AssignmentGrid>
      )}

      {/* Create Assignment Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={resetForm}
        title="Create New Assignment"
      >
        <FormGrid>
          <FormField
            label="Assignment Title"
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            placeholder="Enter assignment title"
            required
          />
          <FormField
            label="Subject"
            type="select"
            value={formData.subject}
            onChange={(e) => handleInputChange("subject", e.target.value)}
            required
          >
            <option value="">Select Subject</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="English">English</option>
            <option value="Computer Science">Computer Science</option>
          </FormField>
          <FormField
            label="Description"
            type="textarea"
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            placeholder="Enter assignment description"
            required
            style={{ minHeight: '120px' }}
          />
          <FormField
            label="Due Date"
            type="date"
            value={formData.dueDate}
            onChange={(e) => handleInputChange("dueDate", e.target.value)}
            required
          />
          <FormField
            label="Maximum Grade"
            type="number"
            value={formData.maxGrade}
            onChange={(e) => handleInputChange("maxGrade", e.target.value)}
            placeholder="100"
            min="1"
            required
          />
        </FormGrid>
        <FormActions>
          <ActionButton 
            variant="secondary" 
            onClick={resetForm}
          >
            Cancel
          </ActionButton>
          <ActionButton 
            variant="success" 
            onClick={handleCreateAssignment}
          >
            <FiPlus /> Create Assignment
          </ActionButton>
        </FormActions>
      </Modal>

      <Toaster />
    </ModernPageLayout>
  );
};

export default FacultyAssignments;
