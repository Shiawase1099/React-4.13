import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ArticleForm from '../components/article/ArticleForm';
import { createArticle } from '../services/api';

function NewArticlePage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (article) => {
    const token = localStorage.getItem('token');

    try {
      const response = await createArticle(article, token);
      navigate(`/articles/${response.article.slug}`);
    } catch (error) {
      setError(
        error.errors
          ? Object.values(error.errors).flat().join(', ')
          : 'Не удалось создать статью',
      );
    }
  };

  return (
    <div className="article-create-page">
     <div className="article-create-container">
        <h1>New Article</h1>

        {error && <p className="error">{error}</p>}

        <ArticleForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

export default NewArticlePage;