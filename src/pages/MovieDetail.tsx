import { Link, useParams } from "react-router";

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <section>
      <h1 className="h3 mb-3">Movie Details</h1>
      <p>
        Clicked Movie ID: <strong>{id}</strong>
      </p>
      <Link to="/" className="btn btn-outline-primary btn-sm">
        Back to Home
      </Link>
    </section>
  );
}