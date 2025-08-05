import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

const SingleMovie = () => {
  const { id } = useParams(); // get movie id from URL
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "https://movieapp-api-lms1.onrender.com";

  // Fetch single movie
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(`${API_URL}/movies/getMovie/${id}`);
        setMovie(response.data);
      } catch (err) {
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  // Submit new comment
  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${API_URL}/movies/addComment/${id}`,
        { comment },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Refresh comments
      const response = await axios.get(`${API_URL}/movies/getMovie/${id}`);
      setMovie(response.data);

      setComment("");
    } catch (err) {
      setError("Failed to add comment. Please log in.");
    }
  };

  if (loading) return <p>Loading movie...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <Navbar />
      <div className="single-movie-page">
        <div className="movie-card" style={{ maxWidth: "600px", margin: "40px auto" }}>
          {/* ✅ Back Button */}
          <button
            onClick={() => navigate(-1)}
            style={{
              background: "#3498db",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              marginBottom: "20px"
            }}
          >
            ← Back
          </button>

          <h1>{movie.title}</h1>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Description:</strong> {movie.description}</p>

          <h3>Comments</h3>
          {movie.comments && movie.comments.length > 0 ? (
            <ul>
              {movie.comments.map((c) => (
                <li key={c._id}>
                  <span>{c.comment}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No comments yet.</p>
          )}

          {/* Add Comment Form */}
          <form onSubmit={handleCommentSubmit} style={{ marginTop: "20px" }}>
            <textarea
              placeholder="Write a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{ width: "100%", padding: "10px", borderRadius: "6px", minHeight: "80px" }}
            />
            <button
              type="submit"
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                background: "#2ecc71",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Post Comment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SingleMovie;
