import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ArticleForm from '../components/article/ArticleForm';
import { getArticle, updateArticle } from '../services/api';

function EditArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getArticle(slug)
      .then((response) => {
        setArticle(response.article);
      })
      .catch(() => {
        setError('Не удалось загрузить статью');
      });
  }, [slug]);

  const handleSubmit = async (updatedArticle) => {
    const token = localStorage.getItem('token');

    try {
      const response = await updateArticle(slug, updatedArticle, token);
      navigate(`/articles/${response.article.slug}`);
    } catch (error) {
      setError(
        error.errors
          ? Object.values(error.errors).flat().join(', ')
          : 'Не удалось обновить статью',
      );
    }
  };

  if (!article) {
    return <p>{error || 'Загрузка статьи...'}</p>;
  }

  return (
    <div className="article-create-page">
      <div className="article-create-container"> 
        <h1>Edit Article</h1>

        {error && <p className="error">{error}</p>}

        <ArticleForm
          initialValues={article}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

export default EditArticlePage;