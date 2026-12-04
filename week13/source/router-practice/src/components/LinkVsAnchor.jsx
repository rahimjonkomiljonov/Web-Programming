import { useState } from 'react';
import { MemoryRouter, Routes, Route, Link } from 'react-router-dom';
import Browser from './Browser.jsx';

// Exercise 1: <Link to="/profile"> against <a href="/profile">.
// Press +1 a few times, then try both. Link changes the page and the counter survives.
// A normal anchor asks the browser to load a document again, so all React state is lost.
function LinkVsAnchor() {
  const [count, setCount] = useState(0);
  // for the demo the anchor reloads this same document
  const here = window.location.pathname + window.location.search;

  return (
    <MemoryRouter>
      <Browser>
        <p>
          <button type="button" onClick={() => setCount((c) => c + 1)}>+1</button> State in memory: <strong>{count}</strong>
        </p>
        <nav>
          <Link to="/">Link: Home</Link>
          <Link to="/profile">Link: Profile</Link>
          <a href={here}>Plain &lt;a href&gt; (reloads)</a>
        </nav>
        <Routes>
          <Route path="/" element={<p>Home page.</p>} />
          <Route path="/profile" element={<p>Profile page. The counter above kept its value.</p>} />
        </Routes>
      </Browser>
    </MemoryRouter>
  );
}

export default LinkVsAnchor;
