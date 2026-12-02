
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ArticlesList from './components/ArticlesList';
import ArticlePage from './components/ArticlePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ArticlesList />} />
        <Route path="/articles" element={<ArticlesList />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
