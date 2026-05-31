import { useEffect, useReducer, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventReducer, initialBookingState } from '../reducer/eventReducer';
import { useAppContext } from '../context/ThemeContext';

function EventBookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState('');
  const [state, dispatch] = useReducer(eventReducer, initialBookingState);

  useEffect(() => {
    fetch(`http://localhost:3001/events/${id}`)
      .then((response) => response.json())
      .then((data) => setEvent(data))
      .catch(() => setError('Unable to load event.'));
  }, [id]);

  if (error) return <div className="container alert alert-danger mt-4">{error}</div>;
  if (!event) return <div className="text-center text-white mt-5">Loading booking page...</div>;

  const selectedTicket = event.ticketTypes.find((ticket) => ticket.id === state.ticketTypeId);
  const totalAmount = selectedTicket ? selectedTicket.price * state.quantity : 0;

  function goToAttendeeStep() {
    if (!state.ticketTypeId || state.quantity < 1) {
      setError('Please select ticket type and quantity.');
      return;
    }

    const attendees = Array.from({ length: state.quantity }, () => ({ name: '', email: '', phone: '' }));
    dispatch({ type: 'SET_ATTENDEES', payload: attendees });
    setError('');
    dispatch({ type: 'NEXT' });
  }

  function updateAttendee(index, field, value) {
    const updatedAttendees = [...state.attendees];
    updatedAttendees[index][field] = value;
    dispatch({ type: 'SET_ATTENDEES', payload: updatedAttendees });
  }

  function validateAttendees() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9\-+\s()]{7,15}$/;

    for (const attendee of state.attendees) {
      if (!attendee.name.trim() || !emailRegex.test(attendee.email) || !phoneRegex.test(attendee.phone)) {
        setError('Please enter valid name, email, and phone for every attendee.');
        return false;
      }
    }

    setError('');
    return true;
  }

  function submitBooking() {
    const booking = {
      userId: 'user1',
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      tickets: [{ type: selectedTicket.name, quantity: state.quantity, price: selectedTicket.price }],
      attendees: state.attendees,
      totalAmount,
      status: 'confirmed',
      bookingDate: new Date().toISOString().split('T')[0],
      referenceNumber: `BK${Date.now()}`,
    };

    fetch('http://localhost:3001/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    })
      .then((response) => {
        if (!response.ok) throw new Error('Booking failed');
        showToast(`Booking successful! Reference: ${booking.referenceNumber}`);
        navigate('/bookings');
      })
      .catch(() => setError('Something went wrong while booking.'));
  }

  return (
    <div className="container mt-4">
      <div className="book-card">
        <h1 className="page-title">Book Tickets</h1>
        <p className="step-text">Step {state.step} of 3</p>
        <div className="progress mb-3">
          <div className="progress-bar" style={{ width: `${(state.step / 3) * 100}%` }}></div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {state.step === 1 && (
          <>
            <h4 className="section-title">1. Select Tickets</h4>
            <select
              className="form-select mb-2"
              value={state.ticketTypeId}
              onChange={(e) =>
                dispatch({
                  type: 'SET_TICKET',
                  payload: { ticketTypeId: e.target.value, quantity: state.quantity },
                })
              }
            >
              <option value="">Select Ticket Type</option>
              {event.ticketTypes.map((ticket) => (
                <option key={ticket.id} value={ticket.id}>
                  {ticket.name} - ${ticket.price}
                </option>
              ))}
            </select>

            <input
              className="form-control mb-2"
              type="number"
              min="1"
              value={state.quantity}
              onChange={(e) =>
                dispatch({
                  type: 'SET_TICKET',
                  payload: { ticketTypeId: state.ticketTypeId, quantity: Number(e.target.value) },
                })
              }
            />
            <h5 className="section-title">Total: ${totalAmount}</h5>
            <button className="btn-read-more" onClick={goToAttendeeStep}>Next</button>
          </>
        )}

        {state.step === 2 && (
          <>
            <h4 className="section-title">2. Attendee Details</h4>
            {state.attendees.map((attendee, index) => (
              <div className="attendee-box" key={index}>
                <h6>Attendee {index + 1}</h6>
                <input className="form-control mb-2" placeholder="Name" value={attendee.name} onChange={(e) => updateAttendee(index, 'name', e.target.value)} />
                <input className="form-control mb-2" placeholder="Email" value={attendee.email} onChange={(e) => updateAttendee(index, 'email', e.target.value)} />
                <input className="form-control mb-2" placeholder="Phone" value={attendee.phone} onChange={(e) => updateAttendee(index, 'phone', e.target.value)} />
              </div>
            ))}
            <button className="btn-secondary-custom" onClick={() => dispatch({ type: 'BACK' })}>Back</button>
            <button className="btn-read-more" onClick={() => validateAttendees() && dispatch({ type: 'NEXT' })}>Next</button>
          </>
        )}

        {state.step === 3 && (
          <>
            <h4 className="section-title">3. Confirmation</h4>
            <p className="book-author">Event: {event.title}</p>
            <p className="book-author">Ticket: {selectedTicket.name}</p>
            <p className="book-author">Quantity: {state.quantity}</p>
            <p className="book-author">Total Amount: ${totalAmount}</p>
            <button className="btn-secondary-custom" onClick={() => dispatch({ type: 'BACK' })}>Back</button>
            <button className="btn-read-more" onClick={submitBooking}>Confirm Booking</button>
          </>
        )}
      </div>
    </div>
  );
}

export default EventBookingPage;
