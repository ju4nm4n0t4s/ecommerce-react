import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login({ setUser }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    if (email.trim() === "" || password.trim() === "") {
      alert("Por favor completa todos los campos")
      return
    }

    const userData = {
      email: email,
    }

    localStorage.setItem("user", JSON.stringify(userData))
    setUser(userData)

    alert("Inicio de sesión exitoso")
    navigate("/")
  }

  return (
    <div className="page">
      <h1>Iniciar sesión</h1>

      <form className="login-form" onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Ingresar</button>
      </form>
    </div>
  )
}

export default Login