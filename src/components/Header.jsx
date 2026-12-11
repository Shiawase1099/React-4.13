
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        Realworld Blog
      </Link>

      <nav className="navigation">
        <Link to="/">Home</Link>
        <a href="#">Sign In</a>
        <a href="#">Sign Up</a>
      </nav>
    </header>
  );
}

export default Header;
