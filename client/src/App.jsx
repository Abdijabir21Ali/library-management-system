import { Routes, Route } from 'react-router-dom';
import { ReadingListProvider } from './context/ReadingListContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import ReadingListPage from './pages/ReadingListPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <ReadingListProvider>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <main className="pb-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route 
              path="/book-space" 
              element={
                <ProtectedRoute>
                  <SpaceBookingPage />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </ReadingListProvider>
  );
}
