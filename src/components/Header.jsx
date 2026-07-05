import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="nav-container">
        <Link to="/" className="logo">
          Hotel Explorer
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/favorites">Favorites</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;