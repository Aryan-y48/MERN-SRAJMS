import axiosWrapper from '../utils/AxiosWrapper';

// Get current user from localStorage
const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

// Get auth token
const getAuthToken = () => {
  return localStorage.getItem('userToken');
};

// Centralized API configuration
const api = {
  // Generic request with auth
  request: async (method, url, data = null, params = null) => {
    const token = getAuthToken();
    const config = {
      method,
      url,
      ...(data && { data }),
      ...(params && { params }),
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    };
    
    try {
      const response = await axiosWrapper(config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // GET request
  get: (url, params = null) => api.request('GET', url, null, params),
  
  // POST request
  post: (url, data) => api.request('POST', url, data),
  
  // PUT request
  put: (url, data) => api.request('PUT', url, data),
  
  // PATCH request
  patch: (url, data) => api.request('PATCH', url, data),
  
  // DELETE request
  delete: (url) => api.request('DELETE', url),
};

export default api;
