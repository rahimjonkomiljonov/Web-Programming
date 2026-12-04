import { useEffect, useState } from 'react';

// Exercise 1: the effect callback itself is not async. An async function always returns a
// Promise, but React expects nothing or a cleanup function. So the async function goes
// inside, and the effect returns the cleanup.
function Clock({ log }) {
  const [status, setStatus] = useState('waiting...');

  useEffect(() => {
    const controller = new AbortController();
    log('effect started');

    async function load() {
      try {
        await fetch('https://jsonplaceholder.typicode.com/posts/1', { signal: controller.signal });
        setStatus('loaded');
        log('request finished');
      } catch (err) {
        if (err.name === 'AbortError') log('request aborted by the cleanup');
        else setStatus('network problem');
      }
    }
    load();

    return () => {
      controller.abort();
      log('cleanup ran');
    };
  }, [log]);

  return <p>Component is on screen: {status}</p>;
}

function EffectAsync() {
  const [shown, setShown] = useState(false);
  const [lines, setLines] = useState([]);
  // the same function on every render, so the effect does not run again because of it
  const [log] = useState(() => (text) => setLines((prev) => [...prev, text].slice(-6)));

  return (
    <div className="card">
      <button type="button" onClick={() => setShown((s) => !s)}>{shown ? 'Remove the component' : 'Mount the component'}</button>
      {shown && <Clock log={log} />}
      <pre className="out" aria-live="polite">{lines.length ? lines.join('\n') : 'Mount it, then remove it, and watch the order.'}</pre>
    </div>
  );
}

export default EffectAsync;
