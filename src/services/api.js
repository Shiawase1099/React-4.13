
const API_URL = 'https://realworld.habsida.net/api';

export const getArticles = async (page = 1, tag = '', author = '') => {
  const limit = 10;
  const offset = (page - 1) * limit;

  let url = `${API_URL}/articles?limit=${limit}&offset=${offset}`;

  if (tag) {
    url += `&tag=${encodeURIComponent(tag)}`;
  }

  if (author) {
    url += `&author=${encodeURIComponent(author)}`;
  }

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error('Не удалось загрузить статьи');
  }

  return data;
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





export const registerUser = async (user) => {
  const response = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ user }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};


export const loginUser = async (user) => {
  const response = await fetch(`${API_URL}/users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ user }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};



export const getCurrentUser = async (token) => {
  const response = await fetch(`${API_URL}/user`, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};


export const updateUser = async (user, token) => {
  const response = await fetch(`${API_URL}/user`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({ user }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};

export const createArticle = async (article, token) => {
  const response = await fetch(`${API_URL}/articles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({ article }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};

export const updateArticle = async (slug, article, token) => {
  const response = await fetch(`${API_URL}/articles/${slug}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({ article }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};

export const deleteArticle = async (slug, token) => {
  const response = await fetch(`${API_URL}/articles/${slug}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Не удалось удалить статью');
  }
};

export const favoriteArticle = async (slug, token) => {
  const response = await fetch(`${API_URL}/articles/${slug}/favorite`, {
    method: 'POST',
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};

export const unfavoriteArticle = async (slug, token) => {
  const response = await fetch(`${API_URL}/articles/${slug}/favorite`, {
    method: 'DELETE',
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data;
};