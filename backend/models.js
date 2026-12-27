import mongoose from 'mongoose';

// Only two collections: users and posts
export const User = mongoose.model('User', new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true } // stored hashed
}, { timestamps: true }));

export const Post = mongoose.model('Post', new mongoose.Schema({
  username: String,
  text: { type: String, maxlength: 1000 },
  image: String,   // base64 data URL
  likes: [String], // usernames of people who liked
  comments: [{ username: String, text: String }]
}, { timestamps: true }));
