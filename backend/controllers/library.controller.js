const ApiResponse = require('../utils/ApiResponse');
const LibraryResource = require('../models/library.model');
const Student = require('../models/details/student-details.model');

// Add library resource
const addResource = async (req, res) => {
  try {
    const resourceData = {
      ...req.body,
      addedBy: req.user.id,
      createdAt: new Date()
    };

    const resource = new LibraryResource(resourceData);
    await resource.save();

    return ApiResponse.success(resource, 'Library resource added successfully').send(res);
  } catch (error) {
    console.error('Error adding library resource:', error);
    return ApiResponse.internalServerError('Failed to add library resource').send(res);
  }
};

// Get all library resources
const getAllResources = async (req, res) => {
  try {
    const { category, status, page = 1, limit = 20 } = req.query;
    
    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const resources = await LibraryResource.find(filter)
      .populate('addedBy', 'firstName lastName')
      .populate('borrowedBy', 'firstName lastName studentId')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await LibraryResource.countDocuments(filter);

    return ApiResponse.success({
      resources,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    }, 'Library resources retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching library resources:', error);
    return ApiResponse.internalServerError('Failed to fetch library resources').send(res);
  }
};

// Get available books
const getAvailableBooks = async (req, res) => {
  try {
    const { category } = req.query;
    
    const filter = { status: 'available', availableCopies: { $gt: 0 } };
    if (category) filter.category = category;

    const resources = await LibraryResource.find(filter)
      .populate('addedBy', 'firstName lastName')
      .sort({ title: 1 });

    return ApiResponse.success(resources, 'Available books retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching available books:', error);
    return ApiResponse.internalServerError('Failed to fetch available books').send(res);
  }
};

// Search books
const searchBooks = async (req, res) => {
  try {
    const { q, category, author } = req.query;
    
    if (!q) {
      return ApiResponse.badRequest('Search query is required').send(res);
    }

    const filter = {
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { subject: { $regex: q, $options: 'i' } },
        { isbn: { $regex: q, $options: 'i' } }
      ]
    };

    if (category) filter.category = category;
    if (author) filter.author = { $regex: author, $options: 'i' };

    const resources = await LibraryResource.find(filter)
      .populate('addedBy', 'firstName lastName')
      .sort({ title: 1 })
      .limit(50);

    return ApiResponse.success(resources, 'Search results retrieved successfully').send(res);
  } catch (error) {
    console.error('Error searching books:', error);
    return ApiResponse.internalServerError('Failed to search books').send(res);
  }
};

// Get book details
const getBookDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const resource = await LibraryResource.findById(id)
      .populate('addedBy', 'firstName lastName')
      .populate('borrowedBy', 'firstName lastName studentId');

    if (!resource) {
      return ApiResponse.notFound('Book not found').send(res);
    }

    return ApiResponse.success(resource, 'Book details retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching book details:', error);
    return ApiResponse.internalServerError('Failed to fetch book details').send(res);
  }
};

// Borrow book
const borrowBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentId, dueDate } = req.body;

    const resource = await LibraryResource.findById(id);

    if (!resource) {
      return ApiResponse.notFound('Book not found').send(res);
    }

    if (resource.availableCopies <= 0) {
      return ApiResponse.badRequest('No copies available').send(res);
    }

    // Check if student has already borrowed this book
    if (resource.borrowedBy && resource.borrowedBy.toString() === studentId) {
      return ApiResponse.badRequest('You have already borrowed this book').send(res);
    }

    // Update book status
    resource.borrowedBy = studentId;
    resource.borrowedDate = new Date();
    resource.dueDate = new Date(dueDate);
    resource.availableCopies -= 1;
    resource.status = resource.availableCopies > 0 ? 'available' : 'borrowed';

    await resource.save();

    // Log activity
    const Activity = require('../models/activity.model');
    await Activity.create({
      studentId,
      type: 'library',
      title: `Book Borrowed: ${resource.title}`,
      description: `Borrowed "${resource.title}" by ${resource.author}`,
      metadata: {
        bookId: resource._id,
        dueDate: resource.dueDate
      }
    });

    return ApiResponse.success(resource, 'Book borrowed successfully').send(res);
  } catch (error) {
    console.error('Error borrowing book:', error);
    return ApiResponse.internalServerError('Failed to borrow book').send(res);
  }
};

// Return book
const returnBook = async (req, res) => {
  try {
    const { id } = req.params;

    const resource = await LibraryResource.findById(id);

    if (!resource) {
      return ApiResponse.notFound('Book not found').send(res);
    }

    if (!resource.borrowedBy) {
      return ApiResponse.badRequest('This book is not currently borrowed').send(res);
    }

    // Calculate fine if overdue
    const today = new Date();
    const dueDate = new Date(resource.dueDate);
    let fine = 0;

    if (today > dueDate) {
      const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
      fine = daysOverdue * 5; // $5 per day overdue
    }

    // Update book status
    const studentId = resource.borrowedBy;
    resource.borrowedBy = null;
    resource.borrowedDate = null;
    resource.dueDate = null;
    resource.returnDate = new Date();
    resource.availableCopies += 1;
    resource.status = 'available';
    resource.fine = fine;

    await resource.save();

    // Log activity
    const Activity = require('../models/activity.model');
    await Activity.create({
      studentId,
      type: 'library',
      title: `Book Returned: ${resource.title}`,
      description: `Returned "${resource.title}"${fine > 0 ? ` with fine: $${fine}` : ''}`,
      metadata: {
        bookId: resource._id,
        fine
      }
    });

    return ApiResponse.success(resource, 'Book returned successfully').send(res);
  } catch (error) {
    console.error('Error returning book:', error);
    return ApiResponse.internalServerError('Failed to return book').send(res);
  }
};

// Get borrowed books for student
const getBorrowedBooks = async (req, res) => {
  try {
    const { studentId } = req.params;

    const borrowedBooks = await LibraryResource.find({
      borrowedBy: studentId,
      status: 'borrowed'
    }).populate('addedBy', 'firstName lastName')
      .sort({ borrowedDate: -1 });

    return ApiResponse.success(borrowedBooks, 'Borrowed books retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching borrowed books:', error);
    return ApiResponse.internalServerError('Failed to fetch borrowed books').send(res);
  }
};

module.exports = {
  addResource,
  getAllResources,
  getAvailableBooks,
  searchBooks,
  getBookDetails,
  borrowBook,
  returnBook,
  getBorrowedBooks
};
