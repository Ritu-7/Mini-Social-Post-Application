import { useEffect, useState } from 'react';
import { api } from '../api.js';
import CreatePost from './CreatePost.jsx';
import PostCard from './PostCard.jsx';

export default function Feed({ user }) {
  const [posts, setPosts] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load(before) {
    setLoading(true); setError('');
    try {
      const data = await api(`/posts${before ? `?before=${before}` : ''}`);
      setPosts((old) => (before ? [...old, ...data.posts] : data.posts));
      setHasMore(data.hasMore);
    } catch (err) { setError(err.message); }
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  // Swap in the updated post so likes/comments show instantly
  const update = (post) => setPosts((old) => old.map((p) => (p._id === post._id ? post : p)));

  return (
    <>
      <CreatePost onCreated={(post) => setPosts((old) => [post, ...old])} />
      {posts.map((p) => <PostCard key={p._id} post={p} user={user} onChange={update} />)}
      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading posts…</p>}
      {!loading && !error && !posts.length && <p className="muted">No posts yet. Write the first one.</p>}
      {!loading && hasMore && <button onClick={() => load(posts.at(-1)._id)}>Load more</button>}
    </>
  );
}
