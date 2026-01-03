import { useDispatch } from "react-redux";
import { setSelectedMovie } from "../reducers/selectedMovieReducer";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  const img = movie.poster_path || movie.backdrop_path;

  return (
    <article
      className="movie-card"
      onClick={() => dispatch(setSelectedMovie(movie.id))}
    >
      <img
        src={`https://image.tmdb.org/t/p/w342${img}`}
        alt={movie.title}
      />
      <h3>{movie.title}</h3>
      <p>{movie.overview.slice(0, 120)}...</p>
    </article>
  );
};

export default MovieCard;
