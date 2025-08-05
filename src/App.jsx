import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import MovieList from './pages/MovieList'; // Make sure this line is correct
import Navbar from './components/Navbar';
import notyf from './Notyf';
import AdminDashboard from './pages/AdminDashboard';
import AddMovie from './pages/AddMovie';
import SingleMovie from './pages/SingleMovie';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/getMovies" element={<MovieList />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/add-movie" element={<AddMovie />} />
        <Route path="/movies/:id" element={<SingleMovie />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;