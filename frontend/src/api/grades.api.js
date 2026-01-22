import api from './api';

export const gradesApi = {
  // Get student grades
  getStudentGrades: async (studentId) => {
    return api.get(`/grades/student/${studentId}`);
  },

  // Get student GPA
  getStudentGPA: async (studentId) => {
    return api.get(`/grades/student/${studentId}/gpa`);
  },

  // Get latest grade
  getLatestGrade: async (studentId) => {
    return api.get(`/grades/student/${studentId}/latest`);
  },

  // Create grade
  createGrade: async (gradeData) => {
    return api.post('/grades', gradeData);
  },

  // Update grade
  updateGrade: async (id, gradeData) => {
    return api.patch(`/grades/${id}`, gradeData);
  },

  // Get grade report
  getGradeReport: async (studentId) => {
    return api.get(`/grades/student/${studentId}/report`);
  },

  // Get exam results
  getExamResults: async (studentId) => {
    return api.get(`/grades/student/${studentId}`);
  },
};

export default gradesApi;
