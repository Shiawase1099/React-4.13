import userIcon from '../icons/user.svg';
import heartIcon from '../icons/heart.svg';
import './ArticlePage.css';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getArticle } from '../services/api';
import Layout from '../components/Layout';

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

  if (loading) return <p className="loading">Loading article...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!article) return <p>Статья не найдена.</p>;

  return (
       <Layout>

      <main className="article-page">
        <section className="article-banner">
          <div className="article-banner-content">
            <h1>{article.title}</h1>

            <div className="author">
              <img
                 className="author-avatar"
                 src={article.author.image || userIcon}
                 alt={`${article.author.username} avatar`}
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
                src={article.author.image || 'src/icons/user.svg'}
                alt=""
              />

              <div>
                <p className="author-name">{article.author.username}</p>
                <span className="date">
                  {new Date(article.createdAt).toLocaleDateString('ru-RU')}
                </span>
              </div>
            </div>

            <button className="like-button" disabled>
              <img src={heartIcon} alt="Favorite" />
              Favorite article
            </button>
          </div>
        </div>
      </main>
    </Layout>
  );
}

export default ArticlePage;
