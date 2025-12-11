
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Reservas from './pages/Reservas';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">
              Sistema de Reservas
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Reservas
                  </Link>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link"
                    href="http://localhost:8000/admin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Admin Django
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Reservas />} />
        </Routes>

        <footer className="bg-dark text-white text-center py-3 mt-5">
          <div className="container">
            <p className="mb-0">
              Sistema de Reservas
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;