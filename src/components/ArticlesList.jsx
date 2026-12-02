
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getArticles, getTags } from '../services/api';


function ArticlesList() {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [articlesCount, setArticlesCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tags, setTags] = useState([]);
  const [tagsLoading, setTagsLoading] = useState(false);
  const [selectedTag, setSelectedTag] = useState('');

  const limit = 10;
  const totalPages = Math.ceil(articlesCount / limit);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getArticles(page, selectedTag);

        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchArticles();
  }, [page, selectedTag]);


  useEffect(() => {
  const fetchTags = async () => {
    try {
      setTagsLoading(true);

      const data = await getTags();

      setTags(data.tags);
    } catch (err) {
      console.log('Ошибка загрузки тегов:', err);
    } finally {
      setTagsLoading(false);
    }
  };

  fetchTags();
}, []);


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

      <section className="banner">
        <h1>Realworld Blog</h1>
        <p>A place to share your knowledge.</p>
      </section>

      <main className="main">
        <section className="tags-section">
          <h3>Popular tags</h3>

  <div className="tags-section">
  <h3>Popular tags</h3>

  <div className="popular-tags">
    {tagsLoading && <p>Загрузка тегов...</p>}

    {!tagsLoading &&
      tags.map((tag) => (
        <button
          className={`tag ${selectedTag === tag ? 'selected' : ''}`}
          key={tag}
          onClick={() => {
            setSelectedTag(tag);
            setPage(1);
          }}
        >
          {tag}
        </button>
      ))}
  </div>

  {selectedTag && (
    <button
      className="clear-filter"
      onClick={() => {
        setSelectedTag('');
        setPage(1);
      }}
    >
      Сбросить фильтр ×
    </button>
  )}
</div>
  </section>

        <section className="articles">
          {loading && <p className="loading">Loading articles...</p>}

          {error && <p className="error">{error}</p>}

          {!loading && !error && articles.length === 0 && (
            <p>Статей пока нет.</p>
          )}

          {!loading &&
            !error &&
            articles.map((article) => (
              <article className="article-card" key={article.slug}>
                <div className="article-top">
                  <div className="author">
                    <span className="author-icon">♟</span>

                    <div>
                      <p className="author-name">
                        {article.author.username}
                      </p>

                      <span className="date">
                        {new Date(article.createdAt).toLocaleDateString(
                          'ru-RU',
                        )}
                      </span>
                    </div>
                  </div>

                  <button className="like-button" disabled>
                    ♥ {article.favoritesCount}
                  </button>
                </div>

                <h2 className="article-title">
                  <Link to={`/articles/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>

                <p className="article-description">
                  {article.description}
                </p>

                <div className="article-tags">
                  {article.tagList.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
        </section>

        {!loading && !error && totalPages > 1 && (
          <div className="pagination">
            {Array.from(
              { length: totalPages },
              (_, index) => index + 1,
            ).map((number) => (
              <button
                key={number}
                className={page === number ? 'active' : ''}
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default ArticlesList;
