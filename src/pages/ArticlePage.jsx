import userIcon from '../icons/user.svg';
import heartIcon from '../icons/heart.svg';
import './ArticlePage.css';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  getArticle,
  getCurrentUser,
  deleteArticle,
  favoriteArticle,
  unfavoriteArticle,
} from '../services/api';

function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [favoriting, setFavoriting] = useState(false);
  const [article, setArticle] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getArticle(slug)
      .then((data) => setArticle(data.article))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

    const token = localStorage.getItem('token');

    if (token) {
      getCurrentUser(token)
        .then((data) => setUser(data.user))
        .catch(() => setUser(null));
    }
  }, [slug]);

  const handleFavorite = async () => {
  const token = localStorage.getItem('token');

  if (!token) {
    navigate('/sign-in');
    return;
  }

  if (favoriting) return;

  setFavoriting(true);

  try {
    const data = article.favorited
      ? await unfavoriteArticle(slug, token)
      : await favoriteArticle(slug, token);

    setArticle(data.article);
  } catch {
    setError('Не удалось изменить лайк');
  } finally {
    setFavoriting(false);
  }
 };

  const handleDelete = async () => {
    const token = localStorage.getItem('token');

    try {
      await deleteArticle(slug, token);
      navigate('/');
    } catch {
      setError('Не удалось удалить статью');
      setShowModal(false);
    }
  };

  if (loading) return <p className="loading">Loading article...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!article) return <p>Статья не найдена.</p>;

  const isAuthor = user?.username === article.author.username;

  return (
    <main className="article-page">
      <section className="article-banner">
        <div className="article-banner-content">
          <h1>{article.title}</h1>

          <div className="author">
            <img
              className="author-avatar"
              src={article.author.image || userIcon}
              alt="Avatar"
            />

            <div>
              <p className="author-name">{article.author.username}</p>
              <span className="date">
                {new Date(article.createdAt).toLocaleDateString('ru-RU')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="article-content">
        <div className="article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.body}
          </ReactMarkdown>
        </div>

        <div className="article-tags">
          {article.tagList.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="article-footer">
      <div className="author">
    <img
      className="author-avatar"
      src={article.author.image || userIcon}
      alt="Avatar"
    />

    <div>
      <p className="author-name">{article.author.username}</p>
      <span className="date">
        {new Date(article.createdAt).toLocaleDateString('ru-RU')}
      </span>
    </div>
  </div>

  {isAuthor ? (
    <div className="article-actions">
      <Link to={`/articles/${slug}/edit`} className="edit-button">
        Edit
      </Link>

      <button
        className="delete-button"
        onClick={() => setShowModal(true)}
      >
        Delete
      </button>
    </div>
  ) : (
    <button
       className="like-button"
       onClick={handleFavorite}
       disabled={favoriting}
>
    <img src={heartIcon} alt="Favorite" />
      {article.favorited ? 'Unfavorite article' : 'Favorite article'}
      {' '}
      {article.favoritesCount}
    </button>
  )}
       </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="confirm-modal">
            <h2>Delete article?</h2>
            <p>Are you sure you want to delete this article?</p>

            <button onClick={handleDelete} className="delete-button">
              Yes, delete
            </button>

            <button
              onClick={() => setShowModal(false)}
              className="edit-button"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default ArticlePage;