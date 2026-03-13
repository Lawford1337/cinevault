import React, { useState } from 'react';
import './index.css';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddMovieForm from './components/AddMovieForm';

function App() {
  const [view, setView] = useState('home');

  return (
    <AppProvider>
      <Navbar view={view} setView={setView} />
      {view === 'home' && <Home />}
      {view === 'add' && <AddMovieForm onSuccess={() => setView('home')} />}
    </AppProvider>
  );
}

export default App;
