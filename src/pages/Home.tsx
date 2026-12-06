import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Movie } from "../types/movie";

//const API_BASE_URL = "https://localhost:7052"; // replace with your MoviesAdminAPI port/URL

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`https://localhost:7052/api/movies`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data: Movie[] = await response.json();
        setMovies(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError((err as Error).message);
        }
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading movies...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <section>
      <h1 className="h3 mb-3">Movies</h1>
      <div className="list-group">
        {movies.map((movie) => (
          <div key={movie.id} className="list-group-item">
            <div className="d-flex justify-content-between align-items-center">
              <Link to={`/movies/${movie.id}`} className="fw-semibold">
                {movie.title}
              </Link>
              <span className="badge text-bg-secondary">
                {movie.audienceRating?.rating} · {movie.genre?.name}
              </span>
            </div>
            <pre className="small bg-light p-2 mt-2 mb-0 rounded">
              {JSON.stringify(movie, null, 2)}
            </pre>
          </div>
        ))}
      </div>
    </section>
  );
}