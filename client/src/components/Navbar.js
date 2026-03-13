import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { createUser } from '../api';
import './Navbar.css';

const Navbar = ({ view, setView }) => {
  const { currentUser, setCurrentUser, users, setUsers, loadUsers, showToast } = useApp();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [newUsername, setNewUsername] = useState('');

  const handleCreateUser = async () => {
    if (!newUsername.trim()) return;
    const colors = ['#e63946', '#457b9d', '#f4a261', '#2a9d8f', '#9b59b6'];
    try {
      const res = await createUser({
        username: newUsername.trim(),
        avatar_color: colors[Math.floor(Math.random() * colors.length)]
      });
      await loadUsers();
      setCurrentUser(res.data);
      setNewUsername('');
      showToast(`Welcome, ${res.data.username}!`);
    } catch (err) {
      showToast(err.response?.data?.error || 'Error creating user');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => setView('home')}>
        <span className="brand-icon">◈</span>
        <span className="brand-name">CineVault</span>
        <span className="brand-sub">CINEMA UNIVERSE</span>
      </div>

      <div className="navbar-links">
        <button className={`nav-link ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
          Vault
        </button>
        <button className={`nav-link ${view === 'add' ? 'active' : ''}`} onClick={() => setView('add')}>
          + Add Film
        </button>
      </div>

      <div className="navbar-user" onClick={() => setShowUserMenu(!showUserMenu)}>
        {currentUser ? (
          <>
            <div className="avatar" style={{ background: currentUser.avatar_color }}>
              {currentUser.username[0].toUpperCase()}
            </div>
            <span className="username">{currentUser.username}</span>
          </>
        ) : (
          <span className="username">Select User</span>
        )}
        <span className="chevron">{showUserMenu ? '▲' : '▼'}</span>

        {showUserMenu && (
          <div className="user-menu">
            <div className="user-menu-header">Switch Profile</div>
            {users.map(user => (
              <div
                key={user.id}
                className={`user-option ${currentUser?.id === user.id ? 'active' : ''}`}
                onClick={() => { setCurrentUser(user); setShowUserMenu(false); }}
              >
                <div className="avatar-sm" style={{ background: user.avatar_color }}>
                  {user.username[0].toUpperCase()}
                </div>
                {user.username}
              </div>
            ))}
            <div className="user-menu-divider" />
            <div className="user-create">
              <input
                value={newUsername}
                onChange={e => setNewUsername(e.target.value)}
                placeholder="New username..."
                onKeyDown={e => e.key === 'Enter' && handleCreateUser()}
                onClick={e => e.stopPropagation()}
              />
              <button onClick={(e) => { e.stopPropagation(); handleCreateUser(); }}>+</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
