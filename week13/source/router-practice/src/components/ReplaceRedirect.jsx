import { useState } from 'react';
import { MemoryRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Browser from './Browser.jsx';

// Exercise 3: after a successful submit, go to /success so that Back does not return
// to the form: navigate('/success', { replace: true })
function Form() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    navigate('/success', { replace: true }); // replaces the form's history entry
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="rr-name">Your name</label>
      <div className="inline-form">
        <input id="rr-name" value={name} onChange={(e) => setName(e.target.value)} required />
        <button type="submit">Submit</button>
      </div>
    </form>
  );
}

function BackButton() {
  const navigate = useNavigate();
  return <button type="button" className="small" onClick={() => navigate(-1)}>← Back</button>;
}

function ReplaceRedirect() {
  // history starts as: Home, then the form (where we are)
  return (
    <MemoryRouter initialEntries={['/', '/form']} initialIndex={1}>
      <Browser extra={<BackButton />}>
        <Routes>
          <Route path="/" element={<><p>Home page.</p><Link to="/form">Open the form</Link></>} />
          <Route path="/form" element={<Form />} />
          <Route path="/success" element={<p><strong>Success!</strong> Now press Back: you land on Home, not on the form.</p>} />
        </Routes>
      </Browser>
    </MemoryRouter>
  );
}

export default ReplaceRedirect;
