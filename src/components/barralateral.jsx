import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';
function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  //funcion para detectar si hay una cuenta ya registrada
  const { isUserLoggedIn, setIsUserLoggedIn } = useAuth();
  if (!isUserLoggedIn) {
    return (
      <div className="sidebar">
        <h2 className="sidebar-logo">Gestionadora de actos funebres</h2>
        <p className="sidebar-slogan">"Piensa hoy, descansa mañana..."</p>
        <nav className="sidebar-menu">
          <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
            Iniciar Sesión
          </NavLink>
          <NavLink to="/register" className={({ isActive }) => (isActive ? 'active' : '')}>
            Registrarse
          </NavLink>
        </nav>
      </div>
    );
  }
  return (
    <>
      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">Gestionadora de actos funebres</h2>
          <p className="sidebar-slogan">"Piensa hoy, descansa mañana..."</p>
        </div>

        <nav className="sidebar-menu">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setIsOpen(false)}>
             Inicio
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setIsOpen(false)}>
            📦 Productos y Ataúdes
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setIsOpen(false)}>
            🏪 Categorías (Césped/Nichos)
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setIsOpen(false)}>
              📄 Perfil
            </NavLink>
          <div className="sidebar-footer">
          <NavLink className="logout-button" onClick={() => setIsUserLoggedIn(false)}>
              🔒 Cerrar Sesión
          </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;