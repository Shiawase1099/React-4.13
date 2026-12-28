import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { getCurrentUser, getArticles } from '../services/api';
import ArticleCard from '../components/article/ArticleCard';
import Pagination from '../components/shared/Pagination';

import './ProfilePage.css';
import userIcon from '../icons/user.svg';

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [articlesCount, setArticlesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const limit = 10;
  const totalPages = Math.ceil(articlesCount / limit);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/sign-in');
      return;
    }

    const loadProfile = async () => {
      try {
        setLoading(true);
        setError('');

        let currentUser = user;

        if (!currentUser) {
          const response = await getCurrentUser(token);
          currentUser = response.user;
          setUser(currentUser);
        }

        const articlesResponse = await getArticles(
          page,
          '',
          currentUser.username,
        );

        setArticles(articlesResponse.articles);
        setArticlesCount(articlesResponse.articlesCount);
      } catch (err) {
        setError(err.message || 'Не удалось загрузить статьи');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [page, navigate, user]);

  if (loading && !user) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="profile-page">
      <div className="profile-cover">
        <img
          className="profile-avatar"
          src={user.image || userIcon}
          alt="Avatar"
        />

        <h1>{user.username}</h1>
      </div>

      <main className="main">
        <h2>My Articles</h2>

        <section className="articles">
          {loading && <p>Loading articles...</p>}

          {error && <p className="error">{error}</p>}

          {!loading && !error && articles.length === 0 && (
            <p>Статей пока нет.</p>
          )}

          {!loading &&
            !error &&
            articles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
              />
            ))}
        </section>

        {!loading && !error && totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </main>
    </div>
  );
}

export default ProfilePage;