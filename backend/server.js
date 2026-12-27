import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Post } from './models.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '3mb' })); // allows compressed images

const fail = (res, message, code = 400) => res.status(code).json({ message });
const session = (user) => ({
  username: user.username,
  token: jwt.sign({ username: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' })
});

// Protects routes: reads "Authorization: Bearer <token>"
function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.username = jwt.verify(token, process.env.JWT_SECRET).username;
    next();
  } catch {
    fail(res, 'Please log in again', 401);
  }
}

app.post('/api/signup', async (req, res) => {
  const username = String(req.body.username || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!username || !email.includes('@') || password.length < 6)
    return fail(res, 'Enter a username, a valid email and a 6+ character password');
  if (await User.exists({ $or: [{ username }, { email }] }))
    return fail(res, 'Username or email is already taken');
  const user = await User.create({ username, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
});

app.post('/api/login', async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password)))
    return fail(res, 'Wrong email or password');
  res.json(session(user));
});

// Public feed with cursor pagination: ?before=<last post id>
app.get('/api/posts', async (req, res) => {
  const filter = req.query.before ? { _id: { $lt: String(req.query.before) } } : {};
  const found = await Post.find(filter).sort({ _id: -1 }).limit(6); // 1 extra to detect more
  res.json({ posts: found.slice(0, 5), hasMore: found.length > 5 });
});

app.post('/api/posts', auth, async (req, res) => {
  const text = String(req.body.text || '').trim();
  const image = String(req.body.image || '');
  if (!text && !image) return fail(res, 'Write something or add a photo');
  if (image && !image.startsWith('data:image/')) return fail(res, 'Invalid image');
  res.status(201).json(await Post.create({ username: req.username, text, image }));
});

// Like / unlike toggle
app.post('/api/posts/:id/like', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return fail(res, 'Post not found', 404);
  const change = post.likes.includes(req.username) ? '$pull' : '$addToSet';
  res.json(await Post.findByIdAndUpdate(post._id, { [change]: { likes: req.username } }, { new: true }));
});

app.post('/api/posts/:id/comment', auth, async (req, res) => {
  const text = String(req.body.text || '').trim().slice(0, 300);
  if (!text) return fail(res, 'Comment is empty');
  const post = await Post.findByIdAndUpdate(
    req.params.id, { $push: { comments: { username: req.username, text } } }, { new: true });
  post ? res.json(post) : fail(res, 'Post not found', 404);
});

app.use((err, req, res, next) => {
  console.error(err);
  fail(res, 'Something went wrong. Try again.', err.status || 500);
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));
