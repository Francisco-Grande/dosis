import { Link } from "react-router-dom";
import { useAuth } from "../contexts/index.js";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-logo" aria-hidden="true">
          <span className="brand-pill" />
        </span>
        <span>
          <strong>Dosis</strong>
          <small>Recetas digitales</small>
        </span>
      </Link>

      {user ? (
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/historial">Historial</Link>
          <Link to="/recetas/nueva">Nueva receta</Link>
          <span className="user-chip">{user.nombre}</span>
          <button className="button button-outline" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <div className="nav-links">
          <Link to="/login">Iniciar sesión</Link>
          <Link className="button button-small" to="/register">
            Registrarse
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
