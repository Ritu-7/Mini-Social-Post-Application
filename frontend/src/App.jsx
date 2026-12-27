import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Auth from './components/Auth.jsx';
import Feed from './components/Feed.jsx';

export default function App() {
  const [user, setUser] = useState(localStorage.getItem('username'));

  const login = ({ username, token }) => {
    localStorage.setItem('username', username);
    localStorage.setItem('token', token);
    setUser(username);
  };
  const logout = () => { localStorage.clear(); setUser(null); };

  return (
    <MotionConfig reducedMotion="user">
      <header>
        <h1>Social</h1>
        {user && <button className="light" onClick={logout}>Log out</button>}
      </header>
      <main>{user ? <Feed user={user} /> : <Auth onLogin={login} />}</main>
    </MotionConfig>
  );
}
