import { Link } from 'react-router-dom';
import { useState } from 'react';

const Card = ({ event }) => {
  const [liked, setLiked] = useState(false);
  const lowestPrice = Math.min(...event.ticketTypes.map((ticket) => ticket.price));

  return (
    <div className="book-card">
      <div className="book-title">
        <span>{event.title}</span>
        <button className="like-btn" >
          
        </button>
      </div>

      <span className="badge-reading">{event.category}</span>
      <div className="book-author mt-2">{event.date}  {event.time}</div>
      <div className="book-author"> {event.location}</div>
      <div className="book-author">From ${lowestPrice}</div>

      <Link to={`/events/${event.id}`}>
        <button className="btn-read-more">View Details</button>
      </Link>
    </div>
  );
};

export default Card;
