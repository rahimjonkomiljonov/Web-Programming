import { MemoryRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom';
import Browser from './Browser.jsx';

// Exercise 4: <Outlet /> marks the place inside a layout where the matched child route is
// drawn. The navbar and footer stay; only the part in the middle changes.
function Layout() {
  return (
    <Browser>
      <nav aria-label="Demo">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/help">Help</NavLink>
      </nav>
      <Outlet />
      <footer>Shared footer</footer>
    </Browser>
  );
}

function OutletLayout() {
  return (
    <MemoryRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<p>Home, drawn in the Outlet.</p>} />
          <Route path="courses" element={<p>Courses, drawn in the same place.</p>} />
          <Route path="help" element={<p>Help, drawn in the same place.</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

export default OutletLayout;
