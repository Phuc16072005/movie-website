import movies from "../data/movies";
import MovieCard from "../components/MovieCard";

function HomePage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách phim</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;