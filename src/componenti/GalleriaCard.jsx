// una sola locandina
const MovieCard = ({ movie }) => (
  <div className="movie-box">
    <button type="button" className="movie-button">
      {/* alcuni film non hanno la locandina: OMDB scrive N/A */}
      {movie.Poster !== 'N/A' ? (
        <img className="movie-poster" src={movie.Poster} alt={movie.Title} />
      ) : (
        <span className="movie-poster no-poster">{movie.Title}</span>
      )}
    </button>
  </div>
)

export default MovieCard
