import { Link, Outlet } from 'react-router';

export function Layout() {
  return (
    <main>
      <header>
        <Link to="/">История операций</Link>
      </header>
      <Outlet />
    </main>
  );
}
