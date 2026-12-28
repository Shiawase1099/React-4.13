
import { Outlet } from 'react-router-dom';
import Header from '../layout/Header';

function Layout() {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
}

export default Layout;