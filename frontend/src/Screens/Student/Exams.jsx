import React, { useEffect, useState } from 'react';
import ModernNavbar from '../../components/UI/ModernNavbar';
import { toast, Toaster } from 'react-hot-toast';
import gradesApi from '../../api/grades.api';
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

const ExamsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const ExamCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 4px solid ${props => {
    switch (props.status) {
      case 'upcoming': return '#ffc107';
      case 'ongoing': return '#17a2b8';
      case 'completed': return '#28a745';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  }};
`;

const ExamTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 12px;
`;

const ExamMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const ExamDate = styled.span`
  font-size: 0.875rem;
  color: #666;
`;

const ExamStatus = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  background: ${props => {
    switch (props.status) {
      case 'upcoming': return '#fff3cd';
      case 'ongoing': return '#d1ecf1';
      case 'completed': return '#d4edda';
      case 'cancelled': return '#f8d7da';
      default: return '#e2e3e5';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'upcoming': return '#856404';
      case 'ongoing': return '#0c5460';
      case 'completed': return '#155724';
      case 'cancelled': return '#721c24';
      default: return '#383d41';
    }
  }};
`;

const ExamDetails = styled.div`
  color: #666;
  margin-bottom: 16px;
  line-height: 1.5;
`;

const ExamInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const ExamLabel = styled.span`
  font-size: 0.875rem;
  color: #666;
`;

const ExamValue = styled.span`
  font-size: 0.875rem;
  color: #333;
  font-weight: 500;
`;

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [examResults, setExamResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchExamData();
  }, []);

  const fetchExamData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [resultsResponse] = await Promise.all([
        gradesApi.getExamResults(user._id)
      ]);
      
      // Mock exam data - in real app this would come from exam API
      const mockExams = [
        {
          _id: '1',
          title: 'Mathematics Midterm',
          subject: 'Mathematics',
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          duration: '2 hours',
          status: 'upcoming',
          totalMarks: 100,
          venue: 'Room 101'
        },
        {
          _id: '2',
          title: 'Physics Quiz',
          subject: 'Physics',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          duration: '1 hour',
          status: 'completed',
          totalMarks: 50,
          venue: 'Room 203'
        },
        {
          _id: '3',
          title: 'Chemistry Lab Exam',
          subject: 'Chemistry',
          date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          duration: '3 hours',
          status: 'upcoming',
          totalMarks: 75,
          venue: 'Lab 2'
        }
      ];
      
      setExams(mockExams);
      setExamResults(resultsResponse.data || []);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch exam data');
    } finally {
      setLoading(false);
    }
  };

  const handleViewResult = (examId) => {
    const result = examResults.find(r => r.examId === examId);
    if (result) {
      toast.success(`Your score: ${result.score}/${result.totalMarks}`);
    } else {
      toast.info('Results not yet available');
    }
  };

  const handleStartExam = (examId) => {
    toast.info('Exam portal would open here');
  };

  if (loading) {
    return (
      <>
        <ModernNavbar />
        <Container>
          <LoadingState message="Loading exam data..." />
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
          <ErrorState message={error} onRetry={fetchExamData} />
        </Container>
        <Toaster position="bottom-center" />
      </>
    );
  }

  return (
    <>
      <ModernNavbar />
      <Container>
        <Title>My Exams</Title>
        
        <SectionContainer title="Upcoming & Recent Exams">
          {exams.length === 0 ? (
            <DashboardCard style={{ textAlign: 'center', padding: '60px' }}>
              <h3>No exams scheduled</h3>
              <p>You don't have any exams at the moment.</p>
            </DashboardCard>
          ) : (
            <ExamsGrid>
              {exams.map((exam) => (
                <ExamCard key={exam._id} status={exam.status}>
                  <ExamTitle>{exam.title}</ExamTitle>
                  <ExamMeta>
                    <ExamDate>
                      {new Date(exam.date).toLocaleDateString()} at {new Date(exam.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </ExamDate>
                    <ExamStatus status={exam.status}>
                      {exam.status}
                    </ExamStatus>
                  </ExamMeta>
                  <ExamDetails>
                    <ExamInfo>
                      <ExamLabel>Subject:</ExamLabel>
                      <ExamValue>{exam.subject}</ExamValue>
                    </ExamInfo>
                    <ExamInfo>
                      <ExamLabel>Duration:</ExamLabel>
                      <ExamValue>{exam.duration}</ExamValue>
                    </ExamInfo>
                    <ExamInfo>
                      <ExamLabel>Venue:</ExamLabel>
                      <ExamValue>{exam.venue}</ExamValue>
                    </ExamInfo>
                    <ExamInfo>
                      <ExamLabel>Total Marks:</ExamLabel>
                      <ExamValue>{exam.totalMarks}</ExamValue>
                    </ExamInfo>
                  </ExamDetails>
                  {exam.status === 'upcoming' ? (
                    <ActionButton 
                      variant="primary" 
                      onClick={() => handleStartExam(exam._id)}
                      style={{ width: '100%' }}
                    >
                      Start Exam
                    </ActionButton>
                  ) : exam.status === 'completed' ? (
                    <ActionButton 
                      variant="success" 
                      onClick={() => handleViewResult(exam._id)}
                      style={{ width: '100%' }}
                    >
                      View Result
                    </ActionButton>
                  ) : (
                    <ActionButton 
                      variant="secondary" 
                      disabled
                      style={{ width: '100%' }}
                    >
                      {exam.status}
                    </ActionButton>
                  )}
                </ExamCard>
              ))}
            </ExamsGrid>
          )}
        </SectionContainer>

        <SectionContainer title="Exam Results">
          {examResults.length === 0 ? (
            <DashboardCard style={{ textAlign: 'center', padding: '60px' }}>
              <h3>No results available</h3>
              <p>Your exam results will appear here once published.</p>
            </DashboardCard>
          ) : (
            <DashboardCard>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#4a90e2', color: 'white' }}>
                    <th style={{ padding: '16px', textAlign: 'left' }}>Exam</th>
                    <th style={{ padding: '16px', textAlign: 'left' }}>Subject</th>
                    <th style={{ padding: '16px', textAlign: 'left' }}>Score</th>
                    <th style={{ padding: '16px', textAlign: 'left' }}>Grade</th>
                    <th style={{ padding: '16px', textAlign: 'left' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {examResults.map((result, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                      <td style={{ padding: '16px' }}>{result.examName}</td>
                      <td style={{ padding: '16px' }}>{result.subject}</td>
                      <td style={{ padding: '16px', fontWeight: '600' }}>
                        {result.score}/{result.totalMarks}
                      </td>
                      <td style={{ padding: '16px', fontWeight: '600', color: '#28a745' }}>
                        {result.grade}
                      </td>
                      <td style={{ padding: '16px' }}>
                        {new Date(result.date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </DashboardCard>
          )}
        </SectionContainer>
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Exams;
