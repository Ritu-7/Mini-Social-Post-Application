import { useState } from 'react';
import { api } from '../api.js';

// Shrinks the photo before upload so the database stays small
async function compress(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

export default function CreatePost({ onCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = ''; // lets the same file be picked again
    if (!file) return;
    try { setImage(await compress(file)); setError(''); }
    catch { setError('Could not read that image'); }
  }

  async function submit() {
    setBusy(true); setError('');
    try {
      onCreated(await api('/posts', { text, image }));
      setText(''); setImage('');
    } catch (err) { setError(err.message); }
    setBusy(false);
  }

  return (
    <div className="card">
      <h2>Create post</h2>
      <textarea rows="3" maxLength="1000" placeholder="What's on your mind?" value={text}
        onChange={(e) => setText(e.target.value)} />
      {image && (
        <>
          <img className="photo" src={image} alt="Preview" />
          <button className="link" onClick={() => setImage('')}>Remove photo</button>
        </>
      )}
      {error && <p className="error">{error}</p>}
      <div className="row between">
        <label className="link">Add photo<input type="file" accept="image/*" hidden onChange={pick} /></label>
        <button disabled={busy || (!text.trim() && !image)} onClick={submit}>{busy ? 'Posting…' : 'Post'}</button>
      </div>
    </div>
  );
}
