import api from './api';

export const assignmentApi = {
  // Get student assignments
  getStudentAssignments: async (studentId) => {
    return api.get(`/students/assignments/${studentId}`);
  },

  // Get all assignments (for admin/faculty)
  getAllAssignments: async () => {
    return api.get('/assignments');
  },

  // Create assignment
  createAssignment: async (assignmentData) => {
    return api.post('/assignments', assignmentData);
  },

  // Update assignment
  updateAssignment: async (id, assignmentData) => {
    return api.patch(`/assignments/${id}`, assignmentData);
  },

  // Delete assignment
  deleteAssignment: async (id) => {
    return api.delete(`/assignments/${id}`);
  },

  // Submit assignment
  submitAssignment: async (id, submissionData) => {
    return api.post(`/assignments/${id}/submit`, submissionData);
  },

  // Get assignment details
  getAssignmentDetails: async (id) => {
    return api.get(`/assignments/${id}`);
  },
};

export default assignmentApi;
