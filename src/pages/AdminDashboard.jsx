import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import notyf from '../Notyf';

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (!token || role !== 'admin') {
      navigate('/'); // redirect non-admins
      return;
    }

    axios.get('https://movieapp-api-lms1.onrender.com/movies/getMovies', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => {
        setMovies(response.data.movies || response.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load movies');
        setLoading(false);
      });
  }, [token, role, navigate]);

  return (
    <div>
      <Navbar />
      <div className="admin-dashboard container">
        <h1 className="page-title">🎬 Admin Dashboard</h1>

        <button
          id="addMovie"
          className="btn-primary"
          onClick={() => navigate('/add-movie')}
        >
          ➕ Add Movie
        </button>

        {loading && <p className="loading">Loading movies...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="movie-grid">
            {movies.length > 0 ? (
              movies.map((movie) => (
                <div className="movie-card" key={movie._id}>
                  <h2>{movie.title}</h2>
                  <p><strong>Director:</strong> {movie.director}</p>
                  <p><strong>Year:</strong> {movie.year}</p>
                  <p><strong>Genre:</strong> {movie.genre}</p>
                  <p className="description">{movie.description}</p>
                </div>
              ))
            ) : (
              <p>No movies available.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
