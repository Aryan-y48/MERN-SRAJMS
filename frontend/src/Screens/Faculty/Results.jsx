import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axiosWrapper from "../../utils/AxiosWrapper";
import CustomButton from "../../components/CustomButton";
import Heading from "../../components/Heading";
import NoData from "../../components/NoData";
import FormField from "../../components/UI/FormField";
import { DataTable, TableDataCell, TableRow } from "../../components/UI/Table";
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  margin-top: 2.5rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
  margin-bottom: 2.5rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const SearchContainer = styled.div`
  margin: 1.5rem 0;
  width: 100%;
`;

const SearchForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SearchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
`;

const ResultsTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1f2937;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  text-align: center;
  
  .dark & {
    background: #1f2937;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  
  .dark & {
    color: #9ca3af;
  }
`;

const GradeBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: white;
  
  ${props => {
    switch (props.grade) {
      case 'A+':
      case 'A':
      case 'A-':
        return 'background: #10b981;';
      case 'B+':
      case 'B':
      case 'B-':
        return 'background: #3b82f6;';
      case 'C+':
      case 'C':
      case 'C-':
        return 'background: #f59e0b;';
      case 'D+':
      case 'D':
        return 'background: #ef4444;';
      case 'F':
        return 'background: #6b7280;';
      default:
        return 'background: #9ca3af;';
    }
  }}
`;

const Results = () => {
  const [searchParams, setSearchParams] = useState({
    subject: "",
    semester: "",
    exam: "",
  });
  const [results, setResults] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [stats, setStats] = useState(null);
  const userToken = localStorage.getItem("userToken");

  useEffect(() => {
    fetchSubjects();
    fetchExams();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await axiosWrapper.get("/faculty/my-subjects", {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      if (response.data.success) {
        setSubjects(response.data.data);
      }
    } catch (error) {
      toast.error("Failed to fetch subjects");
    }
  };

  const fetchExams = async () => {
    try {
      const response = await axiosWrapper.get("/exam", {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      if (response.data.success) {
        setExams(response.data.data);
      }
    } catch (error) {
      toast.error("Failed to fetch exams");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const searchResults = async (e) => {
    e.preventDefault();
    
    if (!searchParams.subject || !searchParams.semester) {
      toast.error("Please select subject and semester");
      return;
    }

    try {
      setDataLoading(true);
      setHasSearched(true);

      const response = await axiosWrapper.get("/grades/subject-grades", {
        params: {
          subject: searchParams.subject,
          semester: searchParams.semester,
          exam: searchParams.exam
        },
        headers: { Authorization: `Bearer ${userToken}` },
      });

      if (response.data.success) {
        setResults(response.data.data.grades || []);
        setStats(response.data.data.stats || null);
        toast.success("Results loaded successfully");
      } else {
        toast.error(response.data.message || "Failed to fetch results");
        setResults([]);
        setStats(null);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching results");
      setResults([]);
      setStats(null);
    } finally {
      setDataLoading(false);
    }
  };

  const calculateGradeDistribution = () => {
    const distribution = {
      'A+': 0, 'A': 0, 'A-': 0,
      'B+': 0, 'B': 0, 'B-': 0,
      'C+': 0, 'C': 0, 'C-': 0,
      'D+': 0, 'D': 0, 'F': 0
    };

    results.forEach(result => {
      const grade = result.grade;
      if (distribution.hasOwnProperty(grade)) {
        distribution[grade]++;
      }
    });

    return distribution;
  };

  const getAverageScore = () => {
    if (results.length === 0) return 0;
    const total = results.reduce((sum, result) => sum + (result.score || 0), 0);
    return (total / results.length).toFixed(1);
  };

  const getPassPercentage = () => {
    if (results.length === 0) return 0;
    const passed = results.filter(result => result.grade !== 'F').length;
    return ((passed / results.length) * 100).toFixed(1);
  };

  return (
    <Container>
      <Header>
        <Heading title="Results Management" />
      </Header>

      <SearchContainer>
        <SearchForm onSubmit={searchResults}>
          <SearchGrid>
            <FormField
              label="Subject"
              type="select"
              name="subject"
              value={searchParams.subject}
              onChange={handleInputChange}
              placeholder="Select Subject"
              options={subjects?.map(subject => ({ value: subject._id, label: subject.name }))}
            />

            <FormField
              label="Semester"
              type="select"
              name="semester"
              value={searchParams.semester}
              onChange={handleInputChange}
              placeholder="Select Semester"
              options={[1, 2, 3, 4, 5, 6, 7, 8].map(sem => ({ value: sem, label: `Semester ${sem}` }))}
            />

            <FormField
              label="Exam"
              type="select"
              name="exam"
              value={searchParams.exam}
              onChange={handleInputChange}
              placeholder="Select Exam (Optional)"
              options={exams?.map(exam => ({ value: exam._id, label: exam.name }))}
            />
          </SearchGrid>

          <CustomButton
            type="submit"
            disabled={dataLoading}
            variant="primary"
            onClick={searchResults}
          >
            {dataLoading ? "Searching..." : "Search Results"}
          </CustomButton>
        </SearchForm>

        {!hasSearched && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '2rem', 
            color: '#6b7280',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '2.5rem 0',
            background: 'white',
            padding: '2.5rem',
            borderRadius: '0.5rem',
            margin: '0 auto',
            width: '40%'
          }}>
            <img
              src="/assets/filter.svg"
              alt="Select filters"
              style={{ width: '16rem', height: '16rem', marginBottom: '1rem' }}
            />
            Please select subject and semester to view results
          </div>
        )}

        {hasSearched && results.length === 0 && (
          <NoData title="No results found" />
        )}

        {results.length > 0 && (
          <>
            {stats && (
              <StatsContainer>
                <StatCard>
                  <StatValue>{results.length}</StatValue>
                  <StatLabel>Total Students</StatLabel>
                </StatCard>
                <StatCard>
                  <StatValue>{getAverageScore()}</StatValue>
                  <StatLabel>Average Score</StatLabel>
                </StatCard>
                <StatCard>
                  <StatValue>{getPassPercentage()}%</StatValue>
                  <StatLabel>Pass Percentage</StatLabel>
                </StatCard>
                <StatCard>
                  <StatValue>{stats.averageGPA || 'N/A'}</StatValue>
                  <StatLabel>Average GPA</StatLabel>
                </StatCard>
              </StatsContainer>
            )}

            <ResultsContainer>
              <ResultsTitle>Student Results</ResultsTitle>
              <DataTable
                headers={["Student Name", "Enrollment No", "Score", "Total", "Percentage", "Grade", "Remarks"]}
                data={results}
                renderRow={(result, index) => (
                  <TableRow key={result._id}>
                    <TableDataCell>
                      {result.studentId?.firstName} {result.studentId?.lastName}
                    </TableDataCell>
                    <TableDataCell>{result.studentId?.enrollmentNo}</TableDataCell>
                    <TableDataCell>{result.score}</TableDataCell>
                    <TableDataCell>{result.totalMarks}</TableDataCell>
                    <TableDataCell>{result.percentage}%</TableDataCell>
                    <TableDataCell>
                      <GradeBadge grade={result.grade}>
                        {result.grade}
                      </GradeBadge>
                    </TableDataCell>
                    <TableDataCell>{result.remarks || '-'}</TableDataCell>
                  </TableRow>
                )}
              />
            </ResultsContainer>

            <ResultsContainer>
              <ResultsTitle>Grade Distribution</ResultsTitle>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', 
                gap: '1rem' 
              }}>
                {Object.entries(calculateGradeDistribution()).map(([grade, count]) => (
                  <StatCard key={grade}>
                    <StatValue>{count}</StatValue>
                    <StatLabel>
                      <GradeBadge grade={grade}>{grade}</GradeBadge>
                    </StatLabel>
                  </StatCard>
                ))}
              </div>
            </ResultsContainer>
          </>
        )}
      </SearchContainer>
    </Container>
  );
};

export default Results;
