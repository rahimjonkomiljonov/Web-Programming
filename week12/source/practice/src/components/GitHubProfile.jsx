import { useEffect, useState } from 'react';

// Friday video lecture challenge: GitHubProfile.
//   the user types a username -> when it changes, fetch https://api.github.com/users/{username}
//   show a loading indicator, then avatar, name, public repo count and bio; a message for 404.
//   BONUS: debounce by 500ms, so it does not fetch on every keystroke.
function GitHubProfile() {
  const [input, setInput] = useState('');
  const [username, setUsername] = useState(''); // follows `input` after 500ms without typing
  const [result, setResult] = useState({ status: 'idle' });

  // Debounce: every keystroke starts a new timer, and the cleanup cancels the previous one.
  useEffect(() => {
    const timer = setTimeout(() => setUsername(input.trim()), 500);
    return () => clearTimeout(timer);
  }, [input]);

  // Fetch whenever the debounced username changes; the cleanup aborts an unfinished request.
  useEffect(() => {
    if (!username) {
      setResult({ status: 'idle' });
      return;
    }
    const controller = new AbortController();
    setResult({ status: 'loading' });

    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { signal: controller.signal });
        if (res.status === 404) return setResult({ status: 'error', message: `No GitHub user called "${username}" (404)` });
        if (res.status === 403 || res.status === 429) return setResult({ status: 'error', message: 'GitHub says too many requests right now. Try again in a few minutes.' });
        if (!res.ok) return setResult({ status: 'error', message: `Request failed (${res.status})` });
        setResult({ status: 'ready', user: await res.json() });
      } catch (err) {
        if (err.name !== 'AbortError') setResult({ status: 'error', message: 'Network problem: check your connection.' });
      }
    }
    load();

    return () => controller.abort();
  }, [username]);

  const { status, user, message } = result;

  return (
    <div className="card">
      <label htmlFor="ghp-user">GitHub username</label>
      <input id="ghp-user" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Start typing, e.g. muxiddin19" autoComplete="off" spellCheck="false" />
      <div aria-live="polite">
        {status === 'idle' && <p className="muted">The search starts half a second after you stop typing.</p>}
        {status === 'loading' && <p className="muted">Loading...</p>}
        {status === 'error' && <p className="error">{message}</p>}
        {status === 'ready' && (
          <div className="profile">
            <img src={user.avatar_url} alt="" width="64" height="64" />
            <div>
              <h3>{user.name || user.login}</h3>
              {user.bio && <p>{user.bio}</p>}
              <p className="muted">{user.public_repos} public repos</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GitHubProfile;
