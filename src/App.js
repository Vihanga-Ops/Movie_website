import React from 'react';
import MovieCard from './components/MovieCard/MovieCard';
import moviesData from './data/movies.json';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1 className="app-title">🎬 Movie List</h1>
      <div className="movies-list">
        {moviesData.map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            year={movie.year}
            director={movie.director}
            duration={movie.duration}
            genres={movie.genres}
            description={movie.description}
            posterUrl={movie.posterUrl}
            backdropUrl={movie.backdropUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default App;