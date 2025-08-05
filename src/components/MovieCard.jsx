import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={movie.poster || 'https://via.placeholder.com/300x450'} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p className="description">{movie.description}</p>

      <Link to={`/movies/${movie._id}`}>
        <button style={{
          background: 'linear-gradient(to right, #2ecc71, #27ae60)',
          color: '#fff',
          border: 'none',
          padding: '10px 20px',
          fontSize: '14px',
          cursor: 'pointer',
          borderRadius: '6px',
          marginTop: '10px'
        }}>
          View Movie
        </button>
      </Link>
    </div>
  );
};

export default MovieCard;
