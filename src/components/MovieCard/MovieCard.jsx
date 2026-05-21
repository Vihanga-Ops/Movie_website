import React, { useState } from 'react';
import './MovieCard.css';

function MovieCard({ id, title, year, director, duration, genres, description, posterUrl, backdropUrl }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="movie-card">
      {/* Backdrop image — right side fading in */}
      <div
        className="movie-backdrop"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      />
      <div className="movie-backdrop-fade" />

      {/* Main content */}
      <div className="movie-content">

        {/* Top row: poster + info */}
        <div className="movie-top">
          <img src={posterUrl} alt={title} className="movie-poster" />
          <div className="movie-info">
            <h2 className="movie-title">{title}</h2>
            <p className="movie-meta-year">{year}, {director}</p>
            <div className="movie-meta-row">
              <span className="movie-duration">{duration} min</span>
              <span className="movie-divider">|</span>
              <span className="movie-genres">{genres.join(', ')}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="movie-description">{description}</p>

        {/* Action icons */}
        <div className="movie-actions">
          {/* Share */}
          <button className="action-btn" title="Share">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
            </svg>
          </button>

          {/* Like */}
          <button
            className={`action-btn ${liked ? 'liked' : ''}`}
            title="Like"
            onClick={() => setLiked(!liked)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          {/* Comment */}
          <button className="action-btn" title="Comment">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}

export default MovieCard;