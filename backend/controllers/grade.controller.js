const ApiResponse = require('../utils/ApiResponse');
const Grade = require('../models/grade.model');
const Student = require('../models/details/student-details.model');

// Create grade
const createGrade = async (req, res) => {
  try {
    const gradeData = {
      ...req.body,
      gradedBy: req.user.id,
      gradedAt: new Date()
    };

    const grade = new Grade(gradeData);
    await grade.save();

    // Log activity
    const Activity = require('../models/activity.model');
    await Activity.create({
      studentId: grade.studentId,
      type: 'grade',
      title: `Grade Posted: ${grade.grade}`,
      description: `Grade ${grade.grade} (${grade.score}/${grade.totalMarks}) posted for ${grade.subject}`,
      metadata: {
        gradeId: grade._id,
        subject: grade.subject,
        score: grade.score,
        totalMarks: grade.totalMarks
      }
    });

    return ApiResponse.success(grade, 'Grade created successfully').send(res);
  } catch (error) {
    console.error('Error creating grade:', error);
    return ApiResponse.internalServerError('Failed to create grade').send(res);
  }
};

// Get student grades
const getStudentGrades = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { semester, academicYear } = req.query;

    const filter = { studentId };
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;

    const grades = await Grade.find(filter)
      .populate('subject', 'name code credits')
      .populate('exam', 'name type')
      .populate('gradedBy', 'firstName lastName')
      .sort({ semester: 1, subject: 1 });

    return ApiResponse.success(grades, 'Student grades retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student grades:', error);
    return ApiResponse.internalServerError('Failed to fetch grades').send(res);
  }
};

// Get latest grade
const getLatestGrade = async (req, res) => {
  try {
    const { studentId } = req.params;

    const latestGrade = await Grade.findOne({ studentId })
      .populate('subject', 'name code')
      .populate('exam', 'name type')
      .sort({ createdAt: -1 });

    return ApiResponse.success(latestGrade, 'Latest grade retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching latest grade:', error);
    return ApiResponse.internalServerError('Failed to fetch latest grade').send(res);
  }
};

// Get student GPA
const getStudentGPA = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { semester, academicYear } = req.query;

    const filter = { studentId };
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;

    const grades = await Grade.find(filter).populate('subject', 'credits');
    
    // Calculate GPA
    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    
    let totalPoints = 0;
    let totalCredits = 0;
    let overallGrade = 'N/A';
    
    grades.forEach(grade => {
      const points = gradePoints[grade.grade] || 0;
      const credits = grade.subject?.credits || 1;
      totalPoints += points * credits;
      totalCredits += credits;
    });
    
    const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
    
    // Determine overall grade
    if (totalCredits > 0) {
      const avgPoints = totalPoints / totalCredits;
      if (avgPoints >= 3.7) overallGrade = 'A';
      else if (avgPoints >= 3.3) overallGrade = 'B+';
      else if (avgPoints >= 3.0) overallGrade = 'B';
      else if (avgPoints >= 2.3) overallGrade = 'C+';
      else if (avgPoints >= 2.0) overallGrade = 'C';
      else if (avgPoints >= 1.3) overallGrade = 'D+';
      else if (avgPoints >= 1.0) overallGrade = 'D';
      else overallGrade = 'F';
    }

    return ApiResponse.success({
      gpa: parseFloat(gpa),
      overallGrade,
      totalCredits,
      totalCourses: grades.length,
      gradeDistribution: calculateGradeDistribution(grades)
    }, 'Student GPA calculated successfully').send(res);
  } catch (error) {
    console.error('Error calculating GPA:', error);
    return ApiResponse.internalServerError('Failed to calculate GPA').send(res);
  }
};

// Get grade report
const getGradeReport = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { semester, academicYear } = req.query;

    const filter = { studentId };
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;

    const grades = await Grade.find(filter)
      .populate('subject', 'name code credits')
      .populate('exam', 'name type')
      .sort({ semester: 1, subject: 1 });

    const report = {
      grades,
      summary: generateGradeSummary(grades),
      performance: calculatePerformanceMetrics(grades),
      trends: calculateGradeTrends(grades)
    };

    return ApiResponse.success(report, 'Grade report generated successfully').send(res);
  } catch (error) {
    console.error('Error generating grade report:', error);
    return ApiResponse.internalServerError('Failed to generate grade report').send(res);
  }
};

// Get exam grades
const getExamGrades = async (req, res) => {
  try {
    const { examId } = req.params;

    const grades = await Grade.find({ exam: examId })
      .populate('studentId', 'firstName lastName studentId')
      .populate('subject', 'name code')
      .sort({ score: -1 });

    return ApiResponse.success(grades, 'Exam grades retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching exam grades:', error);
    return ApiResponse.internalServerError('Failed to fetch exam grades').send(res);
  }
};

// Update grade
const updateGrade = async (req, res) => {
  try {
    const { id } = req.params;
    
    const grade = await Grade.findByIdAndUpdate(
      id,
      { ...req.body, gradedBy: req.user.id, gradedAt: new Date() },
      { new: true }
    ).populate('subject', 'name code');

    if (!grade) {
      return ApiResponse.notFound('Grade not found').send(res);
    }

    return ApiResponse.success(grade, 'Grade updated successfully').send(res);
  } catch (error) {
    console.error('Error updating grade:', error);
    return ApiResponse.internalServerError('Failed to update grade').send(res);
  }
};

// Helper functions
const calculateGradeDistribution = (grades) => {
  const distribution = {
    'A+': 0, 'A': 0, 'A-': 0,
    'B+': 0, 'B': 0, 'B-': 0,
    'C+': 0, 'C': 0, 'C-': 0,
    'D+': 0, 'D': 0, 'F': 0
  };

  grades.forEach(grade => {
    if (distribution.hasOwnProperty(grade.grade)) {
      distribution[grade.grade]++;
    }
  });

  return distribution;
};

const generateGradeSummary = (grades) => {
  const total = grades.length;
  const gradePoints = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'F': 0.0
  };

  let totalPoints = 0;
  let totalCredits = 0;
  let totalScore = 0;
  let totalMaxScore = 0;

  grades.forEach(grade => {
    const points = gradePoints[grade.grade] || 0;
    const credits = grade.subject?.credits || 1;
    totalPoints += points * credits;
    totalCredits += credits;
    totalScore += grade.score;
    totalMaxScore += grade.totalMarks;
  });

  return {
    totalCourses: total,
    gpa: totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00',
    averageScore: total > 0 ? (totalScore / total).toFixed(2) : '0.00',
    totalCredits,
    gradeDistribution: calculateGradeDistribution(grades)
  };
};

const calculatePerformanceMetrics = (grades) => {
  const total = grades.length;
  const aboveAverage = grades.filter(g => g.percentage >= 75).length;
  const average = grades.filter(g => g.percentage >= 60 && g.percentage < 75).length;
  const belowAverage = grades.filter(g => g.percentage < 60).length;

  return {
    aboveAverage: total > 0 ? (aboveAverage / total) * 100 : 0,
    average: total > 0 ? (average / total) * 100 : 0,
    belowAverage: total > 0 ? (belowAverage / total) * 100 : 0,
    consistency: calculateConsistency(grades)
  };
};

const calculateConsistency = (grades) => {
  if (grades.length < 2) return 100;

  const percentages = grades.map(g => g.percentage);
  const mean = percentages.reduce((a, b) => a + b, 0) / percentages.length;
  const variance = percentages.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / percentages.length;
  const standardDeviation = Math.sqrt(variance);

  // Lower standard deviation means more consistent performance
  const consistency = Math.max(0, 100 - (standardDeviation / mean) * 100);
  return Math.round(consistency);
};

const calculateGradeTrends = (grades) => {
  if (grades.length < 2) return null;

  const sortedGrades = grades.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const firstHalf = sortedGrades.slice(0, Math.floor(sortedGrades.length / 2));
  const secondHalf = sortedGrades.slice(Math.floor(sortedGrades.length / 2));

  const firstHalfAvg = firstHalf.reduce((sum, g) => sum + g.percentage, 0) / firstHalf.length;
  const secondHalfAvg = secondHalf.reduce((sum, g) => sum + g.percentage, 0) / secondHalf.length;

  return {
    trend: secondHalfAvg > firstHalfAvg ? 'improving' : secondHalfAvg < firstHalfAvg ? 'declining' : 'stable',
    change: secondHalfAvg - firstHalfAvg
  };
};

module.exports = {
  createGrade,
  getStudentGrades,
  getLatestGrade,
  getStudentGPA,
  getGradeReport,
  getExamGrades,
  updateGrade
};
