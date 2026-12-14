import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Movie, Review } from "../types/movie";

const API_BASE_URL = "https://localhost:7052";

function isPublishedReview(review: Review): boolean {
  return Boolean(review.isPublished) && review.id > 0;
}

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function loadMovieDetail() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/api/movies/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data: Movie = await response.json();
        setMovie(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError((err as Error).message);
        }
      } finally {
        setLoading(false);
      }
    }

    loadMovieDetail();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-4">
        <p className="text-muted">Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
        <Link to="/" className="btn fp-btn-sprout btn-sm">
          Back to Home
        </Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning">Movie not found.</div>
        <Link to="/" className="btn fp-btn-sprout btn-sm">
          Back to Home
        </Link>
      </div>
    );
  }

  const publishedReviews = (movie.reviews ?? []).filter(isPublishedReview);

  return (
    <div className="container py-4">
      <div className="mb-3">
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          ← Back to Movies
        </Link>
      </div>

      <article className="card fp-card shadow-sm mb-4">
        <div className="row g-0">
          <div className="col-md-4">
            {movie.imageUrl ? (
              <img
                src={movie.imageUrl}
                alt={movie.title}
                className="img-fluid rounded-start h-100 w-100"
                style={{ objectFit: "cover", minHeight: "280px" }}
              />
            ) : (
              <div
                className="d-flex align-items-center justify-content-center text-white fw-semibold h-100 p-4"
                style={{ backgroundColor: "var(--fp-russet)", minHeight: "280px" }}
              >
                {movie.title}
              </div>
            )}
          </div>

          <div className="col-md-8">
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                <h1 className="h2 card-title mb-0">{movie.title}</h1>
                {movie.averageRating !== null && movie.averageRating !== undefined && (
                  <span className="badge fp-badge-rating fs-6">
                    {Number(movie.averageRating.toFixed(1))} / 5
                  </span>
                )}
              </div>

              <div className="small text-muted mb-3">
                <span className="badge fp-badge-sprout me-2">
                  {movie.genre?.name}
                </span>
                <span>{movie.audienceRating?.rating}</span>
                {" · "}
                <span>{movie.runTime} min</span>
                {" · "}
                <span>{new Date(movie.releaseDate).toLocaleDateString()}</span>
              </div>

              <p className="card-text">{movie.summary}</p>
            </div>
          </div>
        </div>
      </article>

      <section>
        <h2 className="h4 mb-3">
          Published Critic Reviews ({publishedReviews.length})
        </h2>

        {publishedReviews.length === 0 ? (
          <div className="card fp-card">
            <div className="card-body text-muted">
              No published critic reviews yet for this movie.
            </div>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {publishedReviews.map((review) => {
              const criticName =
                review.user?.name?.trim() || review.createdBy || "Anonymous Critic";

              return (
                <article key={review.id} className="card fp-card shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong className="card-title mb-0">{criticName}</strong>
                      <span className="badge fp-badge-sprout">
                        {review.rating} / 5
                      </span>
                    </div>
                    <p className="card-text">{review.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}