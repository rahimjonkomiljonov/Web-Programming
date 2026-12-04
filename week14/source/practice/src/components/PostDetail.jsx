import { useEffect, useState } from 'react';

// Exercise 2: fetch a post from JSONPlaceholder when the component mounts, and show the
// title or an error message. The buttons also let me try a post that does not exist.
function PostDetail({ id }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`); // fetch does not throw on 404
        setPost(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();

    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="muted">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  return <h3>{post.title}</h3>;
}

function PostDemo() {
  const [id, setId] = useState(1);
  return (
    <div className="card">
      <div className="buttons">
        <button type="button" aria-pressed={id === 1} onClick={() => setId(1)}>Post 1</button>
        <button type="button" aria-pressed={id === 2} onClick={() => setId(2)}>Post 2</button>
        <button type="button" aria-pressed={id === 9999} onClick={() => setId(9999)}>A missing post</button>
      </div>
      <div aria-live="polite">
        {/* the key gives every post a fresh component with fresh state */}
        <PostDetail key={id} id={id} />
      </div>
    </div>
  );
}

export default PostDemo;
