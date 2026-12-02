
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getArticle } from '../services/api';

function ArticlePage() {
  const { slug } = useParams();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getArticle(slug);
        setArticle(data.article);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  if (loading) {
    return <p className="loading">Loading article...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!article) {
    return <p>Статья не найдена.</p>;
  }

  return (
    <div className="app">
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

      <main className="main article-page">
        <Link to="/">← Назад к статьям</Link>

        <h1>{article.title}</h1>

        <div className="author">
          <span className="author-icon">♟</span>
          <div>
            <p className="author-name">
              {article.author.username}
            </p>
            <span className="date">
              {new Date(article.createdAt).toLocaleDateString('ru-RU')}
            </span>
          </div>
        </div>

        <div className="article-tags">
          {article.tagList.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.body}
          </ReactMarkdown>
        </div>
      </main>
    </div>
  );
}

export default ArticlePage;
