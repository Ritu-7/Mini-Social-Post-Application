import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { api } from '../api.js';

export default function PostCard({ post, user, onChange }) {
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const liked = post.likes.includes(user);

  async function send(action, body) {
    setError('');
    try { onChange(await api(`/posts/${post._id}/${action}`, body)); return true; }
    catch (err) { setError(err.message); return false; }
  }

  async function addComment(e) {
    e.preventDefault();
    if (comment.trim() && (await send('comment', { text: comment }))) setComment('');
  }

  return (
    <motion.article className="card" initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', damping: 20 }}>
      <div className="row">
        <span className="avatar">{post.username[0].toUpperCase()}</span>
        <div>
          <strong>{post.username}</strong>
          <div className="muted">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      {post.text && <p className="text">{post.text}</p>}
      {post.image && <img className="photo" src={post.image} alt={`Posted by ${post.username}`} loading="lazy" />}
      {post.likes.length > 0 && <p className="muted">Liked by {post.likes.join(', ')}</p>}
      <div className="row between actions">
        <button className={liked ? 'link liked' : 'link'} onClick={() => send('like', {})}>
          {/* A new key replays the pop when the like changes */}
          <motion.span key={String(liked)} className="heart" initial={{ scale: liked ? 1.8 : 1 }}
            animate={{ scale: 1 }}>{liked ? '♥' : '♡'}</motion.span> {post.likes.length} Like
        </button>
        <button className="link" onClick={() => setOpen(!open)}>💬 {post.comments.length} Comment</button>
      </div>
      {error && <p className="error">{error}</p>}
      <AnimatePresence initial={false}>
      {open && (
        <motion.div className="comments" initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          {post.comments.map((c) => <p key={c._id} className="bubble"><strong>{c.username}</strong> {c.text}</p>)}
          <form className="row" onSubmit={addComment}>
            <input placeholder="Write a comment" aria-label="Comment" maxLength="300" value={comment}
              onChange={(e) => setComment(e.target.value)} />
            <button>Send</button>
          </form>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.article>
  );
}
