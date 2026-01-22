import React, { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import axiosWrapper from "../../utils/AxiosWrapper";
import FormField from "../../components/UI/FormField";
import styled from 'styled-components';
import { FiAward, FiTrendingUp, FiBook, FiBarChart2, FiStar, FiTarget, FiSearch, FiFilter, FiDownload, FiCheck, FiX } from 'react-icons/fi';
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
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid #e5e7eb;
  
  .dark & {
    background: #1f2937;
    border-color: #374151;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
  }
`;

const GradesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const GradeCard = styled.div`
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
  
  ${props => props.gradeType === 'excellent' && `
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
  
  ${props => props.gradeType === 'good' && `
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
  
  ${props => props.gradeType === 'average' && `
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
  
  ${props => props.gradeType === 'poor' && `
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

const GradeHeader = styled.div`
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

const GradeInput = styled.input`
  width: 80px;
  padding: 0.5rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  text-align: center;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  .dark & {
    background: #374151;
    border-color: #4b5563;
    color: #f3f4f6;
    
    &:focus {
      border-color: #60a5fa;
      box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
    }
  }
`;

const GradeMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

const GradeDate = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #6b7280;
  
  .dark & {
    color: #9ca3af;
  }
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
    if (props.rate >= 90) return 'background: #10b981;';
    if (props.rate >= 80) return 'background: #3b82f6;';
    if (props.rate >= 70) return 'background: #f59e0b;';
    if (props.rate >= 60) return 'background: #ef4444;';
    return 'background: #ef4444;';
  }}
  
  .dark & {
    opacity: 0.9;
  }
`;

const GradeContent = styled.div`
  color: #374151;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  
  .dark & {
    color: #d1d5db;
  }
`;

const GradeDetails = styled.div`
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

const AddMarks = () => {
  const [branches, setBranches] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const userToken = localStorage.getItem("userToken");
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState(null);
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [marksData, setMarksData] = useState({});
  const [showSearch, setShowSearch] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setDataLoading(true);
      
      // Mock data for demonstration
      const mockBranches = [
        { _id: "1", name: "Computer Science" },
        { _id: "2", name: "Information Technology" },
        { _id: "3", name: "Electronics" }
      ];
      
      const mockSubjects = [
        { _id: "1", name: "Mathematics", code: "MATH101" },
        { _id: "2", name: "Physics", code: "PHY101" },
        { _id: "3", name: "Chemistry", code: "CHEM101" },
        { _id: "4", name: "Computer Science", code: "CS101" }
      ];
      
      const mockExams = [
        { _id: "1", name: "Midterm Exam", type: "midterm" },
        { _id: "2", name: "Final Exam", type: "final" },
        { _id: "3", name: "Quiz 1", type: "quiz" },
        { _id: "4", name: "Assignment 1", type: "assignment" }
      ];
      
      setBranches(mockBranches);
      setSubjects(mockSubjects);
      setExams(mockExams);
    } catch (error) {
      setError('Failed to load initial data');
      toast.error('Error loading data');
    } finally {
      setDataLoading(false);
    }
  };

  const fetchStudents = async () => {
    if (!selectedBranch || !selectedSubject || !selectedSemester || !selectedExam) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Mock student data
      const mockStudents = [
        {
          _id: "1",
          name: "John Smith",
          rollNumber: "CS001",
          email: "john@example.com",
          currentMarks: 85,
          maxMarks: 100
        },
        {
          _id: "2",
          name: "Emily Johnson",
          rollNumber: "CS002",
          email: "emily@example.com",
          currentMarks: 92,
          maxMarks: 100
        },
        {
          _id: "3",
          name: "Michael Brown",
          rollNumber: "CS003",
          email: "michael@example.com",
          currentMarks: 78,
          maxMarks: 100
        },
        {
          _id: "4",
          name: "Sarah Davis",
          rollNumber: "CS004",
          email: "sarah@example.com",
          currentMarks: 88,
          maxMarks: 100
        },
        {
          _id: "5",
          name: "David Wilson",
          rollNumber: "CS005",
          email: "david@example.com",
          currentMarks: 95,
          maxMarks: 100
        }
      ];
      
      setStudents(mockStudents);
      
      // Initialize marks data
      const initialMarks = {};
      mockStudents.forEach(student => {
        initialMarks[student._id] = student.currentMarks || '';
      });
      setMarksData(initialMarks);
      
    } catch (error) {
      setError('Failed to fetch students');
      toast.error('Error loading students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedBranch && selectedSubject && selectedSemester && selectedExam) {
      fetchStudents();
    }
  }, [selectedBranch, selectedSubject, selectedSemester, selectedExam]);

  const handleMarksChange = (studentId, value) => {
    setMarksData(prev => ({
      ...prev,
      [studentId]: value
    }));
  };

  const getGradeType = (marks, maxMarks) => {
    const percentage = (marks / maxMarks) * 100;
    if (percentage >= 90) return 'excellent';
    if (percentage >= 80) return 'good';
    if (percentage >= 70) return 'average';
    return 'poor';
  };

  const getStats = () => {
    if (students.length === 0) return { total: 0, average: 0, highest: 0, lowest: 0, graded: 0 };
    
    const validMarks = Object.values(marksData).filter(mark => mark !== '');
    const graded = validMarks.length;
    const total = students.length;
    const average = graded > 0 ? Math.round(validMarks.reduce((sum, mark) => sum + Number(mark), 0) / graded) : 0;
    const highest = graded > 0 ? Math.max(...validMarks.map(Number)) : 0;
    const lowest = graded > 0 ? Math.min(...validMarks.map(Number)) : 0;

    return { total, average, highest, lowest, graded };
  };

  const stats = getStats();

  const handleSaveMarks = async () => {
    try {
      setLoading(true);
      
      // Validate all marks are entered
      const unmarkedStudents = students.filter(student => !marksData[student._id]);
      if (unmarkedStudents.length > 0) {
        toast.error(`Please enter marks for all students (${unmarkedStudents.length} remaining)`);
        return;
      }
      
      // Save marks logic here
      toast.success('Marks saved successfully!');
      
    } catch (error) {
      toast.error('Error saving marks');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    toast.success('Exporting marks data...');
    // Implement export logic here
  };

  if (dataLoading) {
    return (
      <ModernPageLayout title="Grade Records" subtitle="Manage student grades and marks">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading data...
        </div>
      </ModernPageLayout>
    );
  }

  return (
    <ModernPageLayout
      title="Grade Records"
      subtitle="Manage student grades and marks"
      extraActions={
        <>
          <ActionButton 
            variant="primary" 
            onClick={handleSaveMarks}
            disabled={students.length === 0 || loading}
            aria-label="Save all marks"
          >
            <FiCheck /> Save All Marks
          </ActionButton>
          <ActionButton 
            variant="secondary" 
            onClick={handleExport}
            disabled={students.length === 0}
            aria-label="Export marks data"
          >
            <FiDownload /> Export
          </ActionButton>
        </>
      }
      stats={[
        {
          variant: 'grades',
          icon: <FiAward />,
          value: stats.total,
          label: 'Total Students'
        },
        {
          variant: 'performance',
          icon: <FiTrendingUp />,
          value: stats.average,
          label: 'Average Marks'
        },
        {
          variant: 'exams',
          icon: <FiStar />,
          value: stats.graded,
          label: 'Graded'
        },
        {
          variant: 'rate',
          icon: <FiTarget />,
          value: stats.highest,
          label: 'Highest'
        }
      ]}
    >
      <SearchContainer>
        <FormField
          label="Branch"
          type="select"
          value={selectedBranch?._id || ""}
          onChange={(e) => setSelectedBranch(branches.find(b => b._id === e.target.value))}
        >
          <option value="">Select Branch</option>
          {branches.map(branch => (
            <option key={branch._id} value={branch._id}>{branch.name}</option>
          ))}
        </FormField>
        
        <FormField
          label="Subject"
          type="select"
          value={selectedSubject?._id || ""}
          onChange={(e) => setSelectedSubject(subjects.find(s => s._id === e.target.value))}
        >
          <option value="">Select Subject</option>
          {subjects.map(subject => (
            <option key={subject._id} value={subject._id}>{subject.name} ({subject.code})</option>
          ))}
        </FormField>
        
        <FormField
          label="Semester"
          type="select"
          value={selectedSemester || ""}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="">Select Semester</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
          <option value="3">Semester 3</option>
          <option value="4">Semester 4</option>
          <option value="5">Semester 5</option>
          <option value="6">Semester 6</option>
          <option value="7">Semester 7</option>
          <option value="8">Semester 8</option>
        </FormField>
        
        <FormField
          label="Exam Type"
          type="select"
          value={selectedExam?._id || ""}
          onChange={(e) => setSelectedExam(exams.find(ex => ex._id === e.target.value))}
        >
          <option value="">Select Exam</option>
          {exams.map(exam => (
            <option key={exam._id} value={exam._id}>{exam.name}</option>
          ))}
        </FormField>
      </SearchContainer>

      {error ? (
        <EmptyState>
          <EmptyStateIcon>❌</EmptyStateIcon>
          <EmptyStateText>
            {error}. Please try again later.
          </EmptyStateText>
          <ActionButton 
            variant="primary" 
            onClick={() => setError(null)}
            style={{ marginTop: '1rem' }}
          >
            Retry
          </ActionButton>
        </EmptyState>
      ) : students.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>📊</EmptyStateIcon>
          <EmptyStateText>
            {!selectedBranch || !selectedSubject || !selectedSemester || !selectedExam
              ? "Please select branch, subject, semester, and exam type to view students."
              : "No students found for the selected criteria."
            }
          </EmptyStateText>
        </EmptyState>
      ) : (
        <GradesGrid>
          {students.map((student) => {
            const marks = marksData[student._id] || '';
            const gradeType = marks ? getGradeType(Number(marks), student.maxMarks) : null;
            
            return (
              <GradeCard key={student._id} gradeType={gradeType}>
                <GradeHeader>
                  <StudentName>{student.name}</StudentName>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <GradeInput
                      type="number"
                      min="0"
                      max={student.maxMarks}
                      value={marks}
                      onChange={(e) => handleMarksChange(student._id, e.target.value)}
                      placeholder="0"
                    />
                    <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      /{student.maxMarks}
                    </span>
                  </div>
                </GradeHeader>
                <GradeMeta>
                  <GradeDate>
                    <FiBook />
                    {student.rollNumber}
                  </GradeDate>
                  <GradeDate>
                    <FiAward />
                    {selectedSubject?.name}
                  </GradeDate>
                </GradeMeta>
                <GradeContent>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    {student.email}
                  </div>
                </GradeContent>
                {marks && (
                  <>
                    <ProgressContainer>
                      <ProgressLabel>Score: {Math.round((Number(marks) / student.maxMarks) * 100)}%</ProgressLabel>
                      <ProgressBar>
                        <ProgressFill 
                          rate={Math.round((Number(marks) / student.maxMarks) * 100)} 
                          style={{ width: `${Math.round((Number(marks) / student.maxMarks) * 100)}%` }} 
                        />
                      </ProgressBar>
                    </ProgressContainer>
                    <GradeDetails>
                      <DetailItem>
                        <DetailLabel>Grade</DetailLabel>
                        <DetailValue>
                          {Math.round((Number(marks) / student.maxMarks) * 100) >= 90 ? 'A' :
                           Math.round((Number(marks) / student.maxMarks) * 100) >= 80 ? 'B' :
                           Math.round((Number(marks) / student.maxMarks) * 100) >= 70 ? 'C' :
                           Math.round((Number(marks) / student.maxMarks) * 100) >= 60 ? 'D' : 'F'}
                        </DetailValue>
                      </DetailItem>
                      <DetailItem>
                        <DetailLabel>Percentage</DetailLabel>
                        <DetailValue>{Math.round((Number(marks) / student.maxMarks) * 100)}%</DetailValue>
                      </DetailItem>
                    </GradeDetails>
                  </>
                )}
              </GradeCard>
            );
          })}
        </GradesGrid>
      )}
      <Toaster />
    </ModernPageLayout>
  );
};

export default AddMarks;
