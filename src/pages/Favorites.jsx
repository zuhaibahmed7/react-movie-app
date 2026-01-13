import '../css/Favorites.css';
import { useMovieContext } from '../contexts/MovieContext';
import MovieCard from '../components/MovieCard'; // 1. Added Missing Import

function Favorites() {
  const { favorites } = useMovieContext();
  console.log("Favorites page:", favorites)


  // 2. Fix Logic: Check if the array is valid AND has items
  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites"> {/* Fixed typo: favories */}
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  // This part now runs if favorites is empty
  return (
    <div className="favorites-empty"> {/* Fixed typo: favpoites-empty */}
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here</p>
    </div>
  );
}

export default Favorites;