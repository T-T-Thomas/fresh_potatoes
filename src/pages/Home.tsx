import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Movie } from "../types/movie";

const API_BASE_URL = "https://localhost:7052";

function formatCriticScore(score?: number | null): string {
  if (score === null || score === undefined) {
    return "No reviews yet";
  }
  const rounded = Number(score.toFixed(1));
  return `${rounded} / 5`;
}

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

        const response = await fetch(`${API_BASE_URL}/api/movies`, {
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

  return (
    <>
      <section className="fp-hero py-4 mb-4">
        <div className="container">
          <span className="badge fp-badge-sprout mb-2">Fresh Potatoes</span>
          <h1 className="display-6 fw-bold mb-1">Fresh Potatoes</h1>
          <p className="mb-0 text-white-50">
            Browse movies, posters, and critic scores across the catalog.
          </p>
        </div>
      </section>

      <div className="container">
        {loading && <p className="text-muted">Loading movies...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="row g-4">
            {movies.map((movie) => (
              <div key={movie.id} className="col-12 col-md-6 col-lg-4">
                <article className="card h-100 fp-card shadow-sm">
                  {movie.imageUrl ? (
                    <img
                      src={movie.imageUrl}
                      alt={movie.title}
                      className="card-img-top"
                      style={{ height: "240px", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="d-flex align-items-center justify-content-center text-white fw-semibold"
                      style={{
                        height: "240px",
                        backgroundColor: "var(--fp-russet)",
                      }}
                    >
                      {movie.title}
                    </div>
                  )}

                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <h2 className="h5 card-title mb-0">{movie.title}</h2>
                      <span className="badge fp-badge-rating">
                        {formatCriticScore(movie.averageRating)}
                      </span>
                    </div>

                    <div className="small text-muted mb-3">
                      <span className="badge fp-badge-sprout me-2">
                        {movie.genre?.name}
                      </span>
                      <span>{movie.audienceRating?.rating}</span>
                      {" · "}
                      <span>{movie.runTime} min</span>
                    </div>

                    <Link
                      to={`/movies/${movie.id}`}
                      className="btn fp-btn-sprout btn-sm mt-2 align-self-start"
                    >
                     Inspect Spud (View Details &amp; Reviews) → 
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}