import { Link } from "react-router-dom";


const NavBarr = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow">
      <div className="container-fluid">
        {/* Título o Logo */}
        <Link className="navbar-brand fw-bold text-primary" to="/">Mi App</Link>

        {/* Botón de menú para móviles */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menú de navegación */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Cerrar sesión</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/reserva">Reservas</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/equipos">Ver Equipos</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBarr;
