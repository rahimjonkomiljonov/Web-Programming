import { useState } from 'react';

// Exercise 4: check the status code and the content type in code, not only the body.
const TARGETS = [
  { label: 'A post (JSON)', url: 'https://jsonplaceholder.typicode.com/posts/1' },
  { label: 'A missing post', url: 'https://jsonplaceholder.typicode.com/posts/9999' },
  { label: 'A web page (HTML)', url: 'https://jsonplaceholder.typicode.com/' },
];

function StatusCheck() {
  const [output, setOutput] = useState('Pick a request.');

  async function check(url) {
    setOutput('Loading...');
    try {
      const res = await fetch(url);
      const type = res.headers.get('content-type') || 'unknown';
      const lines = [`status: ${res.status}`, `ok: ${res.ok}`, `content-type: ${type}`];
      if (!res.ok) lines.push('-> an error status: do not use the body as data');
      else if (!type.includes('application/json')) lines.push('-> not JSON: res.json() would fail');
      else lines.push(`-> safe to parse: "${(await res.json()).title}"`);
      setOutput(lines.join('\n'));
    } catch (err) {
      setOutput(`Request failed: ${err.message}`);
    }
  }

  return (
    <div className="card">
      <div className="buttons">
        {TARGETS.map((t) => (
          <button key={t.url} type="button" onClick={() => check(t.url)}>{t.label}</button>
        ))}
      </div>
      <pre className="out" aria-live="polite">{output}</pre>
    </div>
  );
}

export default StatusCheck;
