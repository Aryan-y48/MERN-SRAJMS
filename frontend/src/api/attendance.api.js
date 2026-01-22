import api from './api';

export const attendanceApi = {
  // Get student attendance
  getStudentAttendance: async (studentId) => {
    return api.get(`/attendance/student/${studentId}`);
  },

  // Get attendance statistics
  getAttendanceStats: async (studentId) => {
    return api.get(`/attendance/student/${studentId}/stats`);
  },

  // Mark attendance
  markAttendance: async (attendanceData) => {
    return api.post('/attendance/mark', attendanceData);
  },

  // Get class attendance
  getClassAttendance: async (classId) => {
    return api.get(`/attendance/class/${classId}`);
  },

  // Get attendance report
  getAttendanceReport: async (studentId, params) => {
    return api.get(`/attendance/student/${studentId}/report`, params);
  },
};

export default attendanceApi;
