import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/events/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error('Event not found');
        return response.json();
      })
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <div className="container alert alert-danger mt-4">{error}</div>;
  if (!event) return <div className="text-center text-white mt-5">Loading event details...</div>;

  return (
    <div className="container mt-4">
      <div className="book-card">
        <h1 className="page-title">{event.title}</h1>
        <p className="book-author">{event.description}</p>
        <p className="book-author">{event.date} {event.time}</p>
        <p className="book-author">{event.location}</p>
        <p className="book-author">Venue: {event.venue}</p>
        <p className="book-author">Organizer: {event.organizerName}</p>

        <h4 className="section-title">Ticket Types</h4>
        {event.ticketTypes.map((ticket) => (
          <div className="ticket-row" key={ticket.id}>
            <span>{ticket.name}</span>
            <span>${ticket.price}</span>
            <span>{ticket.available} available</span>
          </div>
        ))}

        <Link to={`/book/${event.id}`}>
          <button className="btn-read-more mt-3">Book Tickets</button>
        </Link>
      </div>
    </div>
  );
}

export default EventDetailsPage;
