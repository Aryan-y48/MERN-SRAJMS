import React, { useEffect, useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import styled from 'styled-components';
import { FiAward, FiTrendingUp, FiBook, FiBarChart2, FiStar, FiTarget, FiCalendar } from 'react-icons/fi';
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

const GradeTitle = styled.h3`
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

const GradeScore = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
  line-height: 1;
  
  .dark & {
    color: #f3f4f6;
  }
  
  ${props => {
    switch (props.gradeType) {
      case 'excellent':
        return `
          color: #10b981;
          .dark & {
            color: #34d399;
          }
        `;
      case 'good':
        return `
          color: #3b82f6;
          .dark & {
            color: #60a5fa;
          }
        `;
      case 'average':
        return `
          color: #f59e0b;
          .dark & {
            color: #fbbf24;
          }
        `;
      case 'poor':
        return `
          color: #ef4444;
          .dark & {
            color: #f87171;
          }
        `;
      default:
        return `
          color: #6b7280;
          .dark & {
            color: #9ca3af;
          }
        `;
    }
  }}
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

const GradeBadge = styled.span`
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
    switch (props.gradeType) {
      case 'excellent':
        return `
          background: linear-gradient(135deg, #10b981, #059669);
          &:hover {
            background: linear-gradient(135deg, #059669, #047857);
          }
        `;
      case 'good':
        return `
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          &:hover {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
          }
        `;
      case 'average':
        return `
          background: linear-gradient(135deg, #f59e0b, #d97706);
          &:hover {
            background: linear-gradient(135deg, #d97706, #b45309);
          }
        `;
      case 'poor':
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
  background: linear-gradient(90deg, #10b981, #059669);
  border-radius: 9999px;
  transition: width 0.3s ease;
  
  ${props => {
    switch (props.gradeType) {
      case 'excellent':
        return `
          background: linear-gradient(90deg, #10b981, #059669);
        `;
      case 'good':
        return `
          background: linear-gradient(90deg, #3b82f6, #2563eb);
        `;
      case 'average':
        return `
          background: linear-gradient(90deg, #f59e0b, #d97706);
        `;
      case 'poor':
        return `
          background: linear-gradient(90deg, #ef4444, #dc2626);
        `;
      default:
        return `
          background: linear-gradient(90deg, #6b7280, #4b5563);
        `;
    }
  }}
`;

const Grades = () => {
  const [gradesData, setGradesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGradesData();
  }, []);

  const fetchGradesData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data for demonstration
      const mockData = [
        {
          id: 1,
          subject: 'Mathematics',
          assignment: 'Calculus Midterm Exam',
          score: 95,
          maxScore: 100,
          grade: 'A+',
          percentage: 95,
          date: '2024-01-15',
          feedback: 'Excellent work! Clear understanding of complex concepts.',
          type: 'exam'
        },
        {
          id: 2,
          subject: 'Physics',
          assignment: 'Lab Report - Pendulum Experiment',
          score: 82,
          maxScore: 100,
          grade: 'B+',
          percentage: 82,
          date: '2024-01-12',
          feedback: 'Good analysis but needs more detailed methodology.',
          type: 'lab'
        },
        {
          id: 3,
          subject: 'Chemistry',
          assignment: 'Organic Compounds Quiz',
          score: 78,
          maxScore: 100,
          grade: 'B',
          percentage: 78,
          date: '2024-01-10',
          feedback: 'Satisfactory performance. Review molecular structures.',
          type: 'quiz'
        },
        {
          id: 4,
          subject: 'English',
          assignment: 'Essay - Modern Literature',
          score: 88,
          maxScore: 100,
          grade: 'A-',
          percentage: 88,
          date: '2024-01-08',
          feedback: 'Well-written essay with strong arguments.',
          type: 'essay'
        },
        {
          id: 5,
          subject: 'Computer Science',
          assignment: 'Programming Project',
          score: 92,
          maxScore: 100,
          grade: 'A',
          percentage: 92,
          date: '2024-01-05',
          feedback: 'Excellent coding practices and problem-solving skills.',
          type: 'project'
        }
      ];
      
      setGradesData(mockData);
    } catch (err) {
      setError('Failed to fetch grades data');
      toast.error('Error loading grades data');
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const total = gradesData.length;
    const average = total > 0 ? Math.round(gradesData.reduce((sum, grade) => sum + grade.percentage, 0) / total) : 0;
    const highest = total > 0 ? Math.max(...gradesData.map(grade => grade.percentage)) : 0;
    const lowest = total > 0 ? Math.min(...gradesData.map(grade => grade.percentage)) : 0;
    const excellent = gradesData.filter(g => g.percentage >= 90).length;

    return { total, average, highest, lowest, excellent };
  };

  const getGradeType = (percentage) => {
    if (percentage >= 90) return 'excellent';
    if (percentage >= 80) return 'good';
    if (percentage >= 70) return 'average';
    return 'poor';
  };

  const stats = getStats();

  if (loading) {
    return (
      <ModernPageLayout title="Grades" subtitle="View your academic performance and grades">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <LoadingSpinner />
          Loading grades...
        </div>
      </ModernPageLayout>
    );
  }

  if (error) {
    return (
      <ModernPageLayout title="Grades" subtitle="View your academic performance and grades">
        <EmptyState>
          <EmptyStateIcon>❌</EmptyStateIcon>
          <EmptyStateText>
            {error}. Please try again later.
          </EmptyStateText>
          <ActionButton 
            variant="primary" 
            onClick={fetchGradesData}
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
      title="Grades"
      subtitle="View your academic performance and grades"
      stats={[
        {
          variant: 'grades',
          icon: <FiAward />,
          value: stats.total,
          label: 'Total Grades'
        },
        {
          variant: 'performance',
          icon: <FiTrendingUp />,
          value: `${stats.average}%`,
          label: 'Average Score'
        },
        {
          variant: 'exams',
          icon: <FiStar />,
          value: stats.excellent,
          label: 'Excellent (90%+)'
        },
        {
          variant: 'rate',
          icon: <FiTarget />,
          value: `${stats.highest}%`,
          label: 'Highest Score'
        }
      ]}
    >
      {gradesData.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>📊</EmptyStateIcon>
          <EmptyStateText>
            No grades available yet. Your grades will appear here once they are posted.
          </EmptyStateText>
        </EmptyState>
      ) : (
        <GradesGrid>
          {gradesData.map((grade) => {
            const gradeType = getGradeType(grade.percentage);
            return (
              <GradeCard key={grade.id} gradeType={gradeType}>
                <GradeHeader>
                  <GradeTitle>{grade.subject}</GradeTitle>
                  <GradeBadge gradeType={gradeType}>
                    <FiAward />
                    {grade.grade}
                  </GradeBadge>
                </GradeHeader>
                <GradeMeta>
                  <GradeDate>
                    <FiCalendar />
                    {new Date(grade.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </GradeDate>
                </GradeMeta>
                <GradeContent>
                  <strong>{grade.assignment}</strong>
                  <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', fontStyle: 'italic' }}>
                    {grade.feedback}
                  </p>
                </GradeContent>
                <GradeScore gradeType={gradeType}>
                  {grade.score}/{grade.maxScore}
                </GradeScore>
                <ProgressContainer>
                  <ProgressLabel>{grade.percentage}% Score</ProgressLabel>
                  <ProgressBar>
                    <ProgressFill gradeType={gradeType} style={{ width: `${grade.percentage}%` }} />
                  </ProgressBar>
                </ProgressContainer>
                <GradeDetails>
                  <DetailItem>
                    <DetailLabel>Type</DetailLabel>
                    <DetailValue>{grade.type.charAt(0).toUpperCase() + grade.type.slice(1)}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>Percentage</DetailLabel>
                    <DetailValue>{grade.percentage}%</DetailValue>
                  </DetailItem>
                </GradeDetails>
              </GradeCard>
            );
          })}
        </GradesGrid>
      )}
      <Toaster />
    </ModernPageLayout>
  );
};

export default Grades;
