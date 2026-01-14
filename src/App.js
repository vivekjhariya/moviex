import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import TVShowsPage from './pages/TVShowsPage';
import ShortsPage from './pages/ShortsPage';
import MyListPage from './pages/MyListPage';
import './styles/App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/tv-shows" element={<TVShowsPage />} />
          <Route path="/shorts" element={<ShortsPage />} />
          <Route path="/my-list" element={<MyListPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
