import { Link } from "react-router-dom"

function Navbar({ cartCount, user, setUser }) {
  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  return (
    <nav className="navbar">
      <h2>Tienda Virtual</h2>

      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/cart">Carrito ({cartCount})</Link>

        {user ? (
          <>
            <span>{user.email}</span>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </>
        ) : (
          <Link to="/login">Iniciar sesión</Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar