import { Link } from 'react-router-dom';
import userIcon from '../../icons/user.svg';
import heartIcon from '../../icons/heart.svg';
import Tag from '../tags/Tag';


function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <div className="article-top">
        <div className="author">
          <img
            className="author-avatar"
            src={article.author.image || userIcon}
            alt={`${article.author.username} avatar`}
            />

          <div>
            <p className="author-name">
              {article.author.username}
            </p>

            <span className="date">
              {new Date(article.createdAt).toLocaleDateString('ru-RU')}
            </span>
          </div>
        </div>

        <button className="like-button" disabled>
          <img src={heartIcon} alt="Favorite" />
          {article.favoritesCount}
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
             <Tag key={tag}>{tag}</Tag>
         ))}
      </div>
    </article>
  );
}

export default ArticleCard;
