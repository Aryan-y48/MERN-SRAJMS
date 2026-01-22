import React, { useEffect, useState } from 'react';
import ModernNavbar from '../../components/UI/ModernNavbar';
import { toast, Toaster } from 'react-hot-toast';
import gradesApi from '../../api/grades.api';
import attendanceApi from '../../api/attendance.api';
import assignmentApi from '../../api/assignment.api';
import DashboardCard from '../../components/UI/DashboardCard';
import SectionContainer from '../../components/UI/SectionContainer';
import LoadingState from '../../components/UI/LoadingState';
import ErrorState from '../../components/UI/ErrorState';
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

const PerformanceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const PerformanceCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const PerformanceValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #4a90e2;
  margin-bottom: 8px;
`;

const PerformanceLabel = styled.div`
  font-size: 1rem;
  color: #666;
  font-weight: 500;
`;

const PerformanceTable = styled.table`
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const TableHeader = styled.th`
  background: #4a90e2;
  color: white;
  padding: 16px;
  text-align: left;
  font-weight: 600;
`;

const TableCell = styled.td`
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
`;

const Performance = () => {
  const [performanceData, setPerformanceData] = useState({
    grades: [],
    attendance: null,
    assignments: [],
    gpa: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchPerformanceData();
  }, []);

  const fetchPerformanceData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [gradesResponse, attendanceResponse, assignmentsResponse, gpaResponse] = await Promise.all([
        gradesApi.getStudentGrades(user._id),
        attendanceApi.getAttendanceStats(user._id),
        assignmentApi.getStudentAssignments(user._id),
        gradesApi.getStudentGPA(user._id)
      ]);
      
      setPerformanceData({
        grades: gradesResponse.data || [],
        attendance: attendanceResponse.data,
        assignments: assignmentsResponse.data || [],
        gpa: gpaResponse.data
      });
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch performance data');
    } finally {
      setLoading(false);
    }
  };

  const calculateAverageGrade = (grades) => {
    if (!grades || grades.length === 0) return 'N/A';
    
    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    
    const totalPoints = grades.reduce((sum, grade) => sum + (gradePoints[grade.grade] || 0), 0);
    const average = totalPoints / grades.length;
    
    if (average >= 3.7) return 'A';
    if (average >= 3.3) return 'B+';
    if (average >= 3.0) return 'B';
    if (average >= 2.3) return 'C+';
    if (average >= 2.0) return 'C';
    if (average >= 1.3) return 'D+';
    if (average >= 1.0) return 'D';
    return 'F';
  };

  const completedAssignments = performanceData.assignments.filter(a => a.status === 'completed').length;
  const totalAssignments = performanceData.assignments.length;
  const assignmentCompletionRate = totalAssignments > 0 ? Math.round((completedAssignments / totalAssignments) * 100) : 0;

  if (loading) {
    return (
      <>
        <ModernNavbar />
        <Container>
          <LoadingState message="Loading performance data..." />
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
          <ErrorState message={error} onRetry={fetchPerformanceData} />
        </Container>
        <Toaster position="bottom-center" />
      </>
    );
  }

  return (
    <>
      <ModernNavbar />
      <Container>
        <Title>Performance Overview</Title>
        
        <SectionContainer title="Key Metrics">
          <PerformanceGrid>
            <PerformanceCard>
              <PerformanceValue>{performanceData.gpa?.gpa || '0.0'}</PerformanceValue>
              <PerformanceLabel>GPA</PerformanceLabel>
            </PerformanceCard>
            <PerformanceCard>
              <PerformanceValue>{calculateAverageGrade(performanceData.grades)}</PerformanceValue>
              <PerformanceLabel>Average Grade</PerformanceLabel>
            </PerformanceCard>
            <PerformanceCard>
              <PerformanceValue>{performanceData.attendance?.percentage || '0%'}</PerformanceValue>
              <PerformanceLabel>Attendance</PerformanceLabel>
            </PerformanceCard>
            <PerformanceCard>
              <PerformanceValue>{assignmentCompletionRate}%</PerformanceValue>
              <PerformanceLabel>Assignment Rate</PerformanceLabel>
            </PerformanceCard>
          </PerformanceGrid>
        </SectionContainer>

        <SectionContainer title="Academic Performance">
          <DashboardCard>
            <PerformanceTable>
              <thead>
                <tr>
                  <TableHeader>Subject</TableHeader>
                  <TableHeader>Grade</TableHeader>
                  <TableHeader>Credits</TableHeader>
                  <TableHeader>Semester</TableHeader>
                  <TableHeader>Performance</TableHeader>
                </tr>
              </thead>
              <tbody>
                {performanceData.grades.map((grade, index) => (
                  <tr key={index}>
                    <TableCell>{grade.subject}</TableCell>
                    <TableCell>{grade.grade}</TableCell>
                    <TableCell>{grade.credits}</TableCell>
                    <TableCell>{grade.semester}</TableCell>
                    <TableCell>
                      {grade.grade === 'A' || grade.grade === 'A+' ? 'Excellent' :
                       grade.grade === 'B+' || grade.grade === 'B' ? 'Good' :
                       grade.grade === 'C+' || grade.grade === 'C' ? 'Average' :
                       grade.grade === 'D' ? 'Below Average' : 'Poor'}
                    </TableCell>
                  </tr>
                ))}
              </tbody>
            </PerformanceTable>
          </DashboardCard>
        </SectionContainer>
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Performance;
