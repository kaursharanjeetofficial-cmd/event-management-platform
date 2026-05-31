import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useAppContext();

  return (
    <div className="header">
      <div className="container nav-container">
        <div className="logo">Event Management System</div>
        <div className="nav-links">
          <NavLink to="/">Events</NavLink>
          <NavLink to="/bookings">My Bookings</NavLink>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'dark' ? ' Light ' : ' Dark '}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
