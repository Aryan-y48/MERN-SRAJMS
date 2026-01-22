import api from './api';

export const recordsApi = {
  // Get system statistics
  getSystemStats: async () => {
    return api.get('/system/stats');
  },

  // Get system information
  getSystemInfo: async () => {
    return api.get('/system/info');
  },
};

export default recordsApi;
