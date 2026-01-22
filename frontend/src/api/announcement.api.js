import api from './api';

export const announcementApi = {
  // Get all announcements
  getAllAnnouncements: async () => {
    return api.get('/announcements');
  },

  // Get announcements for student
  getStudentAnnouncements: async (studentId) => {
    return api.get(`/announcements/student/${studentId}`);
  },

  // Create announcement
  createAnnouncement: async (announcementData) => {
    return api.post('/announcements', announcementData);
  },

  // Update announcement
  updateAnnouncement: async (id, announcementData) => {
    return api.patch(`/announcements/${id}`, announcementData);
  },

  // Delete announcement
  deleteAnnouncement: async (id) => {
    return api.delete(`/announcements/${id}`);
  },

  // Mark as read
  markAsRead: async (id) => {
    return api.patch(`/announcements/${id}/read`);
  },
};

export default announcementApi;
