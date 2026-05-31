import { useEffect, useState } from 'react';
import ConfirmModal from '../components/ConfirmDialog';
import { useAppContext } from '../context/ThemeContext';
import ConfirmDialog from '../components/ConfirmDialog';

function MyEventBookingsPage() {
  const { showToast } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [bookingToCancel, setBookingToCancel] = useState(null);

  function fetchBookings() {
    setLoading(true);
    fetch('http://localhost:3001/bookings?userId=user1')
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  function confirmCancellation() {
    fetch(`http://localhost:3001/bookings/${bookingToCancel.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'cancelled' }),
    }).then(() => {
      setBookingToCancel(null);
      showToast('Booking cancelled successfully.');
      fetchBookings();
    });
  }

  const filteredBookings = bookings.filter((booking) => {
    const today = new Date();
    const eventDate = new Date(booking.eventDate);
    if (filter === 'Upcoming') return eventDate >= today;
    if (filter === 'Past') return eventDate < today;
    return true;
  });

  if (loading) return <div className="text-center text-white mt-5">Loading bookings...</div>;

  return (
    <div className="container mt-4">
      <h1 className="page-title">My Bookings</h1>

      <select className="form-select mb-3" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All Bookings</option>
        <option value="Upcoming">Upcoming</option>
        <option value="Past">Past</option>
      </select>

      {filteredBookings.length === 0 ? (
        <div className="empty-state">No bookings yet.</div>
      ) : (
        filteredBookings.map((booking) => (
          <div className="book-card" key={booking.id}>
            <div className="book-title">
              <span>{booking.eventTitle}</span>
              <span className={booking.status === 'confirmed' ? 'badge-completed' : 'badge-wishlist'}>
                {booking.status}
              </span>
            </div>
            <div className="book-author">{booking.eventDate}</div>
            <div className="book-author">Tickets: {booking.tickets[0].quantity}</div>
            <div className="book-author">Total: ${booking.totalAmount}</div>
            <div className="book-author">Reference: {booking.referenceNumber}</div>

            {booking.status === 'confirmed' && new Date(booking.eventDate) >= new Date() && (
              <button className="btn-danger-custom w-100" onClick={() => setBookingToCancel(booking)}>
                Cancel Booking
              </button>
            )}
          </div>
        ))
      )}

      {bookingToCancel && (
        <ConfirmDialog
          title="Cancel Booking"
          message={`Are you sure you want to cancel ${bookingToCancel.eventTitle}?`}
          onCancel={() => setBookingToCancel(null)}
          onConfirm={confirmCancellation}
        />
      )}
    </div>
  );
}

export default MyEventBookingsPage;
