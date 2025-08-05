import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const API_URL = 'https://movieapp-api-lms1.onrender.com';

  useEffect(() => {
    fetch(`${API_URL}/movies/getMovies`)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setMovies(data);
        } else if (data.movies && Array.isArray(data.movies)) {
          setMovies(data.movies);
        }
      })
      .catch((error) => console.error('Error:', error));
  }, []);

  return (
    <div className="movie-list">
      {movies.length > 0 ? (
        <ul>
          {movies.map((movie) => (
            <li key={movie._id}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      ) : (
        <p>No movies found.</p>
      )}
    </div>
  );
};

export default MovieList;
