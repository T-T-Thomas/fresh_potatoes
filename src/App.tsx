import { BrowserRouter, Route, Routes, Link } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";

export default function App() {
  return (
    <BrowserRouter>
      <div className="fp-shell">
        <header className="fp-navbar py-3">
          <div className="container d-flex align-items-center justify-content-between">
            <Link
              to="/"
              className="navbar-brand fw-bold fs-4 text-white d-flex align-items-center gap-2 text-decoration-none"
            >
              <img
                src="/FreshPotatoes-preview.png"
                alt="Fresh Potatoes logo"
                className="fp-brand-logo"
              />
              <span>
                Fresh <span style={{ color: "var(--fp-sprout-bright)" }}>Potatoes</span>
              </span>
            </Link>

            <nav className="d-flex align-items-center gap-2">
              <Link to="/" className="fp-nav-link">
                Home
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies/:id" element={<MovieDetail />} />
          </Routes>
        </main>

        <footer className="fp-footer py-3 mt-5">
          <div className="container d-flex flex-wrap justify-content-between gap-2 small">
            <span>Fresh Potatoes · Movie Catalog &amp; Critic Reviews</span>
            <span>Built with React, TypeScript &amp; Bootstrap</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}