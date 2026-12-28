import ArticleCard from '../components/article/ArticleCard';
import { useEffect, useState } from 'react';
import Banner from '../components/layout/Banner';
import { getArticles, getTags } from '../services/api';
import PopularTags from '../components/tags/PopularTags';
import Pagination from '../components/shared/Pagination';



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
  <>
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
  </>
  );
}

export default ArticlesList;
