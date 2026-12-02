
const API_URL = 'https://realworld.habsida.net/api';

export const getArticles = async (page = 1, tag = '') => {
  const limit = 10;
  const offset = (page - 1) * limit;

  let url = `${API_URL}/articles?limit=${limit}&offset=${offset}`;

  if (tag) {
    url += `&tag=${encodeURIComponent(tag)}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Не удалось загрузить статьи');
  }

  return response.json();
};

export const getArticle = async (slug) => {
  const response = await fetch(`${API_URL}/articles/${slug}`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить статью');
  }

  return response.json();
};

export const getTags = async () => {
  const response = await fetch(`${API_URL}/tags`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить теги');
  }

  return response.json();
};
