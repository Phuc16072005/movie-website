import { useParams } from "react-router-dom";
import movies from "../data/movies";

function DetailPage() {
  const { id } = useParams();

  const movie = movies.find(
    (m) => m.id === Number(id)
  );

  if (!movie) {
    return <h2>Không tìm thấy phim.</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>

      <img
        src={movie.image}
        alt={movie.title}
        width="300"
      />

      <p style={{ marginTop: "20px" }}>
        {movie.description}
      </p>
    </div>
  );
}

export default DetailPage;