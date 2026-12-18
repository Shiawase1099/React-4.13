
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../services/api';
import './ProfilePage.css';
import Layout from '../components/Layout';
import userIcon from '../icons/user.svg';


function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/sign-in');
      return;
    }

    getCurrentUser(token)
      .then((response) => {
        setUser(response.user);
      })
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/sign-in');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return null;
  }

  return (
  <Layout>
    <div className="profile-page">
      <div className="profile-cover">
        <img
          className="profile-avatar"
          src={user.image || userIcon}
          alt="Avatar" 
          />

        <h1>{user.username}</h1>
      </div>
    </div>
  </Layout>
);  

}

export default ProfilePage;
