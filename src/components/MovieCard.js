import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div
      style={{
        width: "220px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        margin: "10px",
        textAlign: "center",
      }}
    >
      <img
        src={movie.image}
        alt={movie.title}
        width="200"
        height="300"
      />

      <h3>{movie.title}</h3>

      <p>{movie.description}</p>

      <Link to={`/detail/${movie.id}`}>
        Xem chi tiết
      </Link>
    </div>
  );
}

export default MovieCard;