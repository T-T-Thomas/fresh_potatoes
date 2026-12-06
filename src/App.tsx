import './App.css'
import { BrowserRouter, Route, Routes, Link } from "react-router";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";

export default function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <header className="border-bottom py-3">
          <div className="container d-flex align-items-center justify-content-between">
            <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
              {/* Add your logo image or icon here */}
              <span>MoviesAdmin</span>
            </Link>
            <nav className="d-flex gap-3">
              <Link to="/" className="nav-link">Home</Link>
            </nav>
          </div>
        </header>

        <main className="container my-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies/:id" element={<MovieDetail />} />
          </Routes>
        </main>

        <footer className="border-top py-3 text-muted">
          <div className="container small">
            MoviesAdmin React Client
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
