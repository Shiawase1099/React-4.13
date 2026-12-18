
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../services/api';
import editIcon from '../icons/edit.svg';
import settingsIcon from '../icons/settings.svg';
import userIcon from '../icons/user.svg';


function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      getCurrentUser(token)
        .then((data) => {
          setUser(data.user);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setUser(null);
        });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  return (
    <header className="header">
      <Link to="/" className="logo">
        Realworld Blog
      </Link>

      <nav className="navigation">
        <Link to="/">Home</Link>

        <Link to="/editor" className="navigation-link">
           <img src={editIcon} alt="" />
            New Post
          </Link>

        {user ? (
          <>
            <Link to="/settings" className="navigation-link">
               <img src={settingsIcon} alt="" />
               Settings
            </Link>

            <Link to="/profile" className="navigation-link">
               <img src={userIcon} alt="" />
               {user.username}
            </Link>
            <button onClick={handleLogout}>Log Out</button>
          </>
        ) : (
          <>
            <Link to="/sign-in">Sign In</Link>
            <Link to="/sign-up">Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
