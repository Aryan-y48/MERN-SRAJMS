import api from './api';

export const libraryApi = {
  // Get borrowed books for student
  getBorrowedBooks: async (studentId) => {
    return api.get(`/resources/borrowed/${studentId}`);
  },

  // Get all library resources
  getAllResources: async () => {
    return api.get('/resources');
  },

  // Borrow a book
  borrowBook: async (bookId, studentData) => {
    return api.post(`/resources/${bookId}/borrow`, studentData);
  },

  // Return a book
  returnBook: async (bookId) => {
    return api.post(`/resources/${bookId}/return`);
  },

  // Get available books
  getAvailableBooks: async () => {
    return api.get('/resources/available');
  },

  // Search books
  searchBooks: async (query) => {
    return api.get('/resources/search', { q: query });
  },

  // Get book details
  getBookDetails: async (bookId) => {
    return api.get(`/resources/${bookId}`);
  },
};

export default libraryApi;
