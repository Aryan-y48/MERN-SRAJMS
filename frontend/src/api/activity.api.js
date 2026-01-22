import api from './api';

export const activityApi = {
  // Get student activity feed
  getStudentActivities: async (studentId) => {
    return api.get(`/activities/student/${studentId}`);
  },

  // Get all activities (for admin/faculty)
  getAllActivities: async () => {
    return api.get('/activities');
  },

  // Create activity log
  createActivity: async (activityData) => {
    return api.post('/activities', activityData);
  },

  // Get activities by type
  getActivitiesByType: async (studentId, type) => {
    return api.get(`/activities/type/${type}`, { studentId });
  },

  // Mark activity as read
  markAsRead: async (activityId) => {
    return api.patch(`/activities/${activityId}/read`);
  },
};

export default activityApi;
