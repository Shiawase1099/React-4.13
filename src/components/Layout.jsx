
import Header from './Header';

function Layout({ children }) {
  return (
    <div className="app">
      <Header />
      {children}
    </div>
  );
}

export default Layout;
