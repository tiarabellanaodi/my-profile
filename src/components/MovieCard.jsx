export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <div className="movie-poster-wrap">
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-poster"
          onError={(e) => { e.target.src = "https://placehold.co/200x300/d4edda/2d6a4f?text=No+Poster"; }}
        />
        <div className="movie-genre-badge">{movie.genre}</div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">{movie.year}</p>
      </div>
    </div>
  );
}