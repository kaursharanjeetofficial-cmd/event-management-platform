import { useEffect, useMemo, useRef, useState } from 'react';
import EventCard from '../components/Card';

const API_URL = 'http://localhost:3001/events';

function EventsListPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current?.focus();

    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to fetch events');
        return response.json();
      })
      .then((data) => setEvents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredEvents = useMemo(() => {
    const today = new Date();
    const oneWeek = new Date();
    oneWeek.setDate(today.getDate() + 7);
    const oneMonth = new Date();
    oneMonth.setMonth(today.getMonth() + 1);

    return events
      .filter((event) => event.title.toLowerCase().includes(search.toLowerCase()))
      .filter((event) => category === 'All' || event.category === category)
      .filter((event) => {
        const lowestPrice = Math.min(...event.ticketTypes.map((ticket) => ticket.price));
        if (priceFilter === 'Free') return lowestPrice === 0;
        if (priceFilter === 'Under50') return lowestPrice < 50;
        if (priceFilter === 'Above50') return lowestPrice >= 50;
        return true;
      })
      .filter((event) => {
        const eventDate = new Date(event.date);
        if (dateFilter === 'Upcoming') return eventDate >= today;
        if (dateFilter === 'ThisWeek') return eventDate >= today && eventDate <= oneWeek;
        if (dateFilter === 'ThisMonth') return eventDate >= today && eventDate <= oneMonth;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price') {
          const priceA = Math.min(...a.ticketTypes.map((ticket) => ticket.price));
          const priceB = Math.min(...b.ticketTypes.map((ticket) => ticket.price));
          return priceA - priceB;
        }
        return new Date(a.date) - new Date(b.date);
      });
  }, [events, search, category, dateFilter, priceFilter, sortBy]);

  if (loading) return <div className="text-center text-white mt-5">Loading events...</div>;
  if (error) return <div className="container alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <h1 className="page-title">Events</h1>

      <div className="filter-panel">
        <input
          ref={searchInputRef}
          className="form-control"
          placeholder="Search by event title..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Music">Music</option>
          <option value="Sports">Sports</option>
          <option value="Arts">Arts</option>
        </select>

        <select className="form-select" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
          <option value="All">All Dates</option>
          <option value="Upcoming">Upcoming</option>
          <option value="ThisWeek">This Week</option>
          <option value="ThisMonth">This Month</option>
        </select>

        <select className="form-select" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
          <option value="All">All Prices</option>
          <option value="Free">Free</option>
          <option value="Under50">Under $50</option>
          <option value="Above50">$50+</option>
        </select>

        <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="price">Sort by Price</option>
        </select>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="empty-state">No events found.</div>
      ) : (
        filteredEvents.map((event) => <EventCard key={event.id} event={event} />)
      )}
    </div>
  );
}

export default  EventsListPage;
