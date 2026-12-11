import ArticleCard from '../components/ArticleCard';
import Header from '../components/Header';
import { useEffect, useState } from 'react';
import Banner from '../components/Banner';
import { getArticles, getTags } from '../services/api';
import PopularTags from '../components/PopularTags';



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
      
      <Header />

      <Banner />

      <main className="main">
        <PopularTags
       tags={tags}
       tagsLoading={tagsLoading}
       selectedTag={selectedTag}
       onTagClick={(tag) => {
           setSelectedTag(tag);
           setPage(1);
           }}
       onClear={() => {
           setSelectedTag('');
           setPage(1);
          }}
/>

        <section className="articles">
          {loading && <p className="loading">Loading articles...</p>}

          {error && <p className="error">{error}</p>}

          {!loading && !error && articles.length === 0 && (
            <p>Статей пока нет.</p>
          )}

          {!loading &&
            !error &&
            articles.map((article) => (
  <ArticleCard key={article.slug} article={article} />
            ))  }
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
