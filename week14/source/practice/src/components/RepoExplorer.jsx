import { useEffect, useState } from 'react';

// Video lecture challenge: GitHub Repository Explorer.
//   a username input -> /users/{username}/repos?per_page=10&sort=updated
//   loading spinner; cards with name, description, stars, language, last updated;
//   a message for an unknown user (404); a card opens the repository on GitHub.
//   Bonus: a dropdown that filters by language.
const updated = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function RepoExplorer() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState(null); // { name } set on Search
  const [result, setResult] = useState({ status: 'idle' });
  const [language, setLanguage] = useState('All');

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    setResult({ status: 'loading' });
    setLanguage('All');

    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(query.name)}/repos?per_page=10&sort=updated`, { signal: controller.signal });
        if (res.status === 404) return setResult({ status: 'error', message: `There is no GitHub user called "${query.name}" (404).` });
        if (res.status === 403 || res.status === 429) return setResult({ status: 'error', message: 'GitHub’s request limit has been reached. Try again later.' });
        if (!res.ok) return setResult({ status: 'error', message: `Request failed (HTTP ${res.status}).` });
        setResult({ status: 'ready', repos: await res.json(), name: query.name });
      } catch (err) {
        if (err.name !== 'AbortError') setResult({ status: 'error', message: 'Network problem: check your connection.' });
      }
    }
    load();

    return () => controller.abort(); // a newer search cancels the older one
  }, [query]);

  function search(e) {
    e.preventDefault();
    const name = input.trim();
    if (name) setQuery({ name }); // a new object, so searching the same name again retries
  }

  const repos = result.repos || [];
  const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))].sort();
  const shown = repos.filter((r) => language === 'All' || r.language === language);

  return (
    <div className="card">
      <form className="inline-form" onSubmit={search}>
        <label className="sr-only" htmlFor="ex-user">GitHub username</label>
        <input id="ex-user" value={input} onChange={(e) => setInput(e.target.value)} placeholder="GitHub username" autoComplete="off" />
        <button type="submit">Search</button>
      </form>

      <div aria-live="polite">
        {result.status === 'idle' && <p className="muted">Try “muxiddin19” or your own username.</p>}
        {result.status === 'loading' && <p><span className="spinner" aria-hidden="true" />Loading repositories...</p>}
        {result.status === 'error' && <p className="error">{result.message}</p>}
        {result.status === 'ready' && repos.length === 0 && <p>{result.name} has no public repositories.</p>}
      </div>

      {result.status === 'ready' && repos.length > 0 && (
        <>
          <label htmlFor="ex-lang">Language</label>
          <select id="ex-lang" value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="All">All languages</option>
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <p className="muted" role="status">Showing {shown.length} of {repos.length}</p>
          <ul className="repos">
            {shown.map((r) => (
              <li key={r.id} className="repo">
                <h3><a href={r.html_url} target="_blank" rel="noopener noreferrer">{r.name}</a></h3>
                <p>{r.description || 'No description.'}</p>
                <p className="meta">
                  <span>⭐ {r.stargazers_count}</span>
                  <span>{r.language || 'No language'}</span>
                  <span>Updated {updated(r.updated_at)}</span>
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default RepoExplorer;
