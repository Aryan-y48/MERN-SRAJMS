import React, { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import axiosWrapper from "../utils/AxiosWrapper";
import CustomButton from "../components/CustomButton";
import Heading from "../components/Heading";
import NoData from "../components/NoData";
import FormField from "../components/UI/FormField";
import Modal from "../components/UI/Modal";
import DeleteConfirm from "../components/DeleteConfirm";
import styled from 'styled-components';
import { FiPlus, FiEdit2, FiTrash2, FiCheck, FiX, FiCalendar, FiCheckCircle, FiCircle, FiSearch, FiFilter, FiTag, FiArchive, FiStar } from 'react-icons/fi';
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
  ModernPageLayout,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbSeparator,
  BreadcrumbLink,
  BreadcrumbCurrent
} from "../components/UI/ModernPageLayout";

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

const TagContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
`;

const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  background: linear-gradient(135deg, #e5e7eb, #d1d5db);
  color: #374151;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  
  .dark & {
    background: linear-gradient(135deg, #4b5563, #374151);
    color: #d1d5db;
  }
`;

const JournalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const JournalCard = styled.div`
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
  
  ${props => props.completed && `
    opacity: 0.8;
    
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
`;

const JournalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  gap: 1rem;
`;

const JournalTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  line-height: 1.4;
  flex: 1;
  transition: all 0.2s ease;
  
  ${props => props.completed && `
    text-decoration: line-through;
    opacity: 0.6;
  `}
  
  .dark & {
    color: #f3f4f6;
  }
`;

const JournalMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

const JournalDate = styled.div`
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
      default:
        return `
          background: linear-gradient(135deg, #6b7280, #4b5563);
        `;
    }
  }}
`;

const JournalContent = styled.div`
  color: #374151;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  white-space: pre-wrap;
  font-size: 1rem;
  
  .dark & {
    color: #d1d5db;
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

const Journal = () => {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const userToken = localStorage.getItem("userToken");

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tags: []
  });

  const fetchJournals = useCallback(async () => {
    try {
      setLoading(true);
      console.log('Fetching journals...');
      
      const response = await axiosWrapper.get("/journals/me", {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      console.log('Fetch journals response:', response.data);
      
      if (response.data.success) {
        setJournals(response.data.data);
        console.log('Journals set:', response.data.data);
      } else {
        toast.error("Failed to fetch journals");
      }
    } catch (error) {
      console.error('Fetch journals error:', error);
      console.error('Error response:', error.response?.data);
      toast.error(error.response?.data?.message || "Error fetching journals");
    } finally {
      setLoading(false);
    }
  }, [userToken]);

  useEffect(() => {
    // Check if user is authenticated
    if (!userToken) {
      console.error('No user token found');
      toast.error('Please login to access journal');
      return;
    }
    
    console.log('User token found:', userToken.substring(0, 20) + '...');
    fetchJournals();
  }, [userToken, fetchJournals]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const createJournal = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error("Title and content are required");
      return;
    }

    try {
      setLoading(true);
      console.log('Creating journal with data:', formData);
      
      const response = await axiosWrapper.post("/journals", formData, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      console.log('Journal creation response:', response.data);
      
      if (response.data.success) {
        toast.success("Journal entry created successfully");
        setShowAddModal(false);
        setFormData({ title: "", content: "" });
        fetchJournals();
      } else {
        toast.error(response.data.message || "Failed to create journal entry");
      }
    } catch (error) {
      console.error('Journal creation error:', error);
      console.error('Error response:', error.response?.data);
      toast.error(error.response?.data?.message || "Error creating journal entry");
    } finally {
      setLoading(false);
    }
  };

  const updateJournal = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error("Title and content are required");
      return;
    }

    try {
      setLoading(true);
      console.log('Updating journal with data:', formData);
      
      const response = await axiosWrapper.put(`/journals/${selectedJournal}`, formData, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      console.log('Journal update response:', response.data);
      
      if (response.data.success) {
        toast.success("Journal entry updated successfully");
        setShowEditModal(false);
        setFormData({ title: "", content: "" });
        setSelectedJournal(null);
        fetchJournals();
      } else {
        toast.error(response.data.message || "Failed to update journal entry");
      }
    } catch (error) {
      console.error('Journal update error:', error);
      console.error('Error response:', error.response?.data);
      toast.error(error.response?.data?.message || "Error updating journal entry");
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (id) => {
    try {
      const response = await axiosWrapper.patch(`/journals/${id}`, {}, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      if (response.data.success) {
        toast.success("Journal status updated");
        fetchJournals();
      } else {
        toast.error("Failed to update journal status");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error updating journal status");
    }
  };

  const editJournal = (journal) => {
    setFormData({
      title: journal.title,
      content: journal.content
    });
    setSelectedJournal(journal._id);
    setShowEditModal(true);
  };

  const deleteJournal = async (id) => {
    try {
      const response = await axiosWrapper.delete(`/journals/${id}`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      if (response.data.success) {
        toast.success("Journal entry deleted successfully");
        setIsDeleteConfirmOpen(false);
        setSelectedJournal(null);
        fetchJournals();
      } else {
        toast.error("Failed to delete journal entry");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error deleting journal entry");
    }
  };

  const resetForm = () => {
    setFormData({ title: "", content: "" });
    setSelectedJournal(null);
    setShowAddModal(false);
    setShowEditModal(false);
  };

  const getStats = () => {
    const total = journals.length;
    const completed = journals.filter(j => j.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, completionRate };
  };

  const stats = getStats();

  const filteredAndSortedJournals = React.useMemo(() => {
    let filtered = journals;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(journal => 
        journal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        journal.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by status
    if (filterStatus !== "all") {
      filtered = filtered.filter(journal => {
        if (filterStatus === "completed") return journal.completed;
        if (filterStatus === "pending") return !journal.completed;
        return true;
      });
    }
    
    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "title":
          return a.title.localeCompare(b.title);
        case "status":
          return (a.completed ? 1 : 0) - (b.completed ? 1 : 0);
        default:
          return 0;
      }
    });
    
    return sorted;
  }, [journals, searchTerm, filterStatus, sortBy]);

  return (
    <ModernPageLayout
      title="My Daily Journal"
      subtitle="Track your thoughts, tasks, and progress"
      showBreadcrumb={true}
      breadcrumbItems={[
        { label: "Dashboard", href: "/student/home" },
        { label: "Journal" }
      ]}
      extraActions={
        <ActionButton 
          variant="success" 
          onClick={() => setShowAddModal(true)}
          aria-label="Add new journal entry"
        >
          <FiPlus /> Add Entry
        </ActionButton>
      }
      stats={[
        {
          variant: 'total',
          icon: <FiCalendar />,
          value: stats.total,
          label: 'Total Entries'
        },
        {
          variant: 'completed',
          icon: <FiCheckCircle />,
          value: stats.completed,
          label: 'Completed'
        },
        {
          variant: 'pending',
          icon: <FiCircle />,
          value: stats.pending,
          label: 'Pending'
        },
        {
          variant: 'rate',
          icon: <FiCheck />,
          value: `${stats.completionRate}%`,
          label: 'Completion Rate'
        }
      ]}
    >
      <SearchContainer>
        <SearchInput>
          <FormField
            type="text"
            placeholder="Search journal entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<FiSearch />}
          />
        </SearchInput>
        <FilterSelect>
          <FormField
            type="select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            icon={<FiFilter />}
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </FormField>
        </FilterSelect>
        <FilterSelect>
          <FormField
            type="select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            icon={<FiCalendar />}
          >
            <option value="date">Sort by Date</option>
            <option value="title">Sort by Title</option>
            <option value="status">Sort by Status</option>
          </FormField>
        </FilterSelect>
      </SearchContainer>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading journals...
        </div>
      ) : filteredAndSortedJournals.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>🔍</EmptyStateIcon>
          <EmptyStateText>
            No journal entries match your search criteria. Try adjusting your filters or search terms.
          </EmptyStateText>
        </EmptyState>
      ) : (
        <JournalGrid>
          {filteredAndSortedJournals.map((journal) => (
            <JournalCard key={journal._id} completed={journal.completed}>
              <JournalHeader>
                <JournalTitle completed={journal.completed}>
                  {journal.title}
                </JournalTitle>
                <StatusBadge status={journal.completed ? 'completed' : 'pending'}>
                  {journal.completed ? <FiCheckCircle /> : <FiCircle />}
                  {journal.completed ? "Completed" : "Pending"}
                </StatusBadge>
              </JournalHeader>
              <JournalMeta>
                <JournalDate>
                  <FiCalendar />
                  {new Date(journal.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </JournalDate>
              </JournalMeta>
              <JournalContent>{journal.content}</JournalContent>
              <ActionButtons>
                <ActionButton
                  variant="info"
                  onClick={() => toggleComplete(journal._id)}
                  disabled={loading}
                  aria-label={journal.completed ? "Mark as pending" : "Mark as complete"}
                >
                  {journal.completed ? <FiX /> : <FiCheck />}
                  {journal.completed ? "Mark Pending" : "Mark Complete"}
                </ActionButton>
                <ActionButton
                  variant="primary"
                  onClick={() => editJournal(journal)}
                  disabled={loading}
                  aria-label="Edit journal entry"
                >
                  <FiEdit2 /> Edit
                </ActionButton>
                <ActionButton
                  variant="danger"
                  onClick={() => {
                    setSelectedJournal(journal._id);
                    setIsDeleteConfirmOpen(true);
                  }}
                  disabled={loading}
                  aria-label="Delete journal entry"
                >
                  <FiTrash2 /> Delete
                </ActionButton>
              </ActionButtons>
            </JournalCard>
          ))}
        </JournalGrid>
      )}

      {/* Add Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={resetForm}
        title="Add Journal Entry"
      >
        <FormGrid>
          <FormField
            label="Title"
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            placeholder="Enter journal title"
            required
          />
          <FormField
            label="Content"
            type="textarea"
            value={formData.content}
            onChange={(e) => handleInputChange("content", e.target.value)}
            placeholder="Write your thoughts, tasks, or ideas..."
            required
            style={{ minHeight: '120px' }}
          />
        </FormGrid>
        <FormActions>
          <ActionButton 
            variant="secondary" 
            onClick={resetForm}
            disabled={loading}
          >
            <FiX /> Cancel
          </ActionButton>
          <ActionButton 
            variant="success" 
            onClick={createJournal}
            disabled={loading || !formData.title.trim() || !formData.content.trim()}
          >
            {loading ? <><LoadingSpinner /> Adding...</> : <><FiPlus /> Add Entry</>}
          </ActionButton>
        </FormActions>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={resetForm}
        title="Edit Journal Entry"
      >
        <FormGrid>
          <FormField
            label="Title"
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            placeholder="Enter journal title"
            required
          />
          <FormField
            label="Content"
            type="textarea"
            value={formData.content}
            onChange={(e) => handleInputChange("content", e.target.value)}
            placeholder="Write your thoughts, tasks, or ideas..."
            required
            style={{ minHeight: '120px' }}
          />
        </FormGrid>
        <FormActions>
          <ActionButton 
            variant="secondary" 
            onClick={resetForm}
            disabled={loading}
          >
            <FiX /> Cancel
          </ActionButton>
          <ActionButton 
            variant="primary" 
            onClick={updateJournal}
            disabled={loading || !formData.title.trim() || !formData.content.trim()}
          >
            {loading ? <><LoadingSpinner /> Updating...</> : <><FiEdit2 /> Update Entry</>}
          </ActionButton>
        </FormActions>
      </Modal>

      {/* Delete Confirmation */}
      <DeleteConfirm
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={() => deleteJournal(selectedJournal)}
        message="Are you sure you want to delete this journal entry? This action cannot be undone."
      />
    </ModernPageLayout>
  );
};

export default Journal;
