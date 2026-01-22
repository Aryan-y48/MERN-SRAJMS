import React, { useEffect, useState } from 'react';
import ModernNavbar from '../../components/UI/ModernNavbar';
import { toast, Toaster } from 'react-hot-toast';
import libraryApi from '../../api/library.api';
import DashboardCard from '../../components/UI/DashboardCard';
import SectionContainer from '../../components/UI/SectionContainer';
import LoadingState from '../../components/UI/LoadingState';
import ErrorState from '../../components/UI/ErrorState';
import ActionButton from '../../components/UI/ActionButton';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 32px;
`;

const BooksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const BookCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 4px solid #4a90e2;
`;

const BookTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 12px;
`;

const BookMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const BookAuthor = styled.span`
  font-size: 0.875rem;
  color: #666;
`;

const BookStatus = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  background: #e3f2fd;
  color: #1976d2;
`;

const BookDetails = styled.div`
  color: #666;
  margin-bottom: 16px;
  line-height: 1.5;
`;

const BookInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const BookLabel = styled.span`
  font-size: 0.875rem;
  color: #666;
`;

const BookValue = styled.span`
  font-size: 0.875rem;
  color: #333;
  font-weight: 500;
`;

const Library = () => {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchBorrowedBooks();
  }, []);

  const fetchBorrowedBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await libraryApi.getBorrowedBooks(user._id);
      setBorrowedBooks(response.data || []);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch library data');
    } finally {
      setLoading(false);
    }
  };

  const handleReturnBook = async (bookId) => {
    try {
      toast.loading('Returning book...');
      await libraryApi.returnBook(bookId);
      toast.success('Book returned successfully!');
      fetchBorrowedBooks(); // Refresh the list
    } catch (err) {
      toast.error('Failed to return book');
    }
  };

  if (loading) {
    return (
      <>
        <ModernNavbar />
        <Container>
          <LoadingState message="Loading library data..." />
        </Container>
        <Toaster position="bottom-center" />
      </>
    );
  }

  if (error) {
    return (
      <>
        <ModernNavbar />
        <Container>
          <ErrorState message={error} onRetry={fetchBorrowedBooks} />
        </Container>
        <Toaster position="bottom-center" />
      </>
    );
  }

  return (
    <>
      <ModernNavbar />
      <Container>
        <Title>My Library</Title>
        
        <SectionContainer title="Borrowed Books">
          {borrowedBooks.length === 0 ? (
            <DashboardCard style={{ textAlign: 'center', padding: '60px' }}>
              <h3>No borrowed books</h3>
              <p>You haven't borrowed any books from the library yet.</p>
            </DashboardCard>
          ) : (
            <BooksGrid>
              {borrowedBooks.map((book) => (
                <BookCard key={book._id}>
                  <BookTitle>{book.title}</BookTitle>
                  <BookMeta>
                    <BookAuthor>by {book.author}</BookAuthor>
                    <BookStatus>Borrowed</BookStatus>
                  </BookMeta>
                  <BookDetails>
                    {book.description}
                  </BookDetails>
                  <BookInfo>
                    <BookLabel>ISBN:</BookLabel>
                    <BookValue>{book.isbn}</BookValue>
                  </BookInfo>
                  <BookInfo>
                    <BookLabel>Borrowed:</BookLabel>
                    <BookValue>{new Date(book.borrowedDate).toLocaleDateString()}</BookValue>
                  </BookInfo>
                  <BookInfo>
                    <BookLabel>Due:</BookLabel>
                    <BookValue>{new Date(book.dueDate).toLocaleDateString()}</BookValue>
                  </BookInfo>
                  <ActionButton 
                    variant="warning" 
                    onClick={() => handleReturnBook(book._id)}
                    style={{ width: '100%' }}
                  >
                    Return Book
                  </ActionButton>
                </BookCard>
              ))}
            </BooksGrid>
          )}
        </SectionContainer>
      </Container>
      <Toaster position="bottom-center" />
    </>
  );
};

export default Library;
