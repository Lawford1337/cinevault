import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUsers, seedMovies } from '../api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadUsers();
    seedMovies().catch(() => {});
  }, []);

  const loadUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
      if (res.data.length > 0 && !currentUser) {
        setCurrentUser(res.data[0]);
      }
    } catch (err) {
      console.error('Failed to load users');
    }
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AppContext.Provider value={{ currentUser, setCurrentUser, users, setUsers, loadUsers, toast, showToast }}>
      {children}
      {toast && <div className="toast">{toast}</div>}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
