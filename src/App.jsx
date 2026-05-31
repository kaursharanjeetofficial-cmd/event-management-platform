import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventLists from './pages/EventsListPage';
import EventDetailsPage from './pages/EventDetailsPage';
import EventBookingPage from './pages/EventBookingPage';
import MyEventBookingsPage from './pages/MyEventBookingsPage';
import Toast from './components/Toast';

function App() {
  return (
    <>
      <Navbar />
      <Toast />
      <Routes>
        <Route path="/" element={<EventLists />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />
        <Route path="/book/:id" element={<EventBookingPage />} />
        <Route path="/bookings" element={<MyEventBookingsPage />} />
      </Routes>
    </>
  );
}

export default App;
