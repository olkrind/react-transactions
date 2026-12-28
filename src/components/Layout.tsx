import { NavLink, Outlet } from 'react-router';

function linkStyle({ isActive }: { isActive: boolean }) {
  return { fontWeight: isActive ? 'bold' : 'normal' };
}

export function Layout() {
  return (
    <main>
      <nav style={{ display: 'flex', gap: 16 }}>
        <NavLink to="/" style={linkStyle}>
          История операций
        </NavLink>
        <NavLink to="/flagged" style={linkStyle}>
          Отмеченные
        </NavLink>
      </nav>
      <Outlet />
    </main>
  );
}
