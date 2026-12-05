import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router";

import "../styles/styles.css";
import { useAuth } from "../context/AuthContext";
import { ROL_HOME } from "../config/navigation";
import { idRolToRol } from "../types";
import { mensajeError } from "../utils/errores";
import Logo from "../components/ui/Logo";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [verPassword, setVerPassword] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      const usuario = await login(correo.trim(), password);
      // Cada rol entra a su propio panel (1 admin, 2 docente, 3 estudiante).
      navigate(ROL_HOME[idRolToRol(usuario.id_rol)], { replace: true });
    } catch (err) {
      setError(await mensajeError(err, "Error al iniciar sesión"));
      setCargando(false);
    }
  }

  return (
    <section className="login-container">
      <div className="login-card">
        {/* IZQUIERDA */}
        <div className="login-left">
          <Link to="/">
              <Logo size="lg" light />
          </Link>
          <p>Bienvenido nuevamente al sistema de votaciones estudiantiles.</p>
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Login" />
        </div>

        {/* DERECHA */}
        <div className="login-right">
          <h2>Iniciar Sesión</h2>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* CORREO */}
            <div className="mb-3">
              <label className="form-label" htmlFor="login-correo">Correo electrónico</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fa-solid fa-envelope"></i>
                </span>
                <input
                  id="login-correo"
                  type="email"
                  className="form-control"
                  placeholder="Ingrese su correo"
                  autoComplete="username"
                  autoFocus
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* CONTRASEÑA */}
            <div className="mb-3">
              <label className="form-label" htmlFor="login-password">Contraseña</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input
                  id="login-password"
                  type={verPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Ingrese su contraseña"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setVerPassword((v) => !v)}
                  aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  <i className={`fa-solid ${verPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>

            <div className="text-end mb-3">
              <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
            </div>

            {/* INGRESAR */}
            <button type="submit" className="login-btn d-block text-center w-100 border-0" disabled={cargando}>
              {cargando ? "Ingresando..." : "Ingresar"}
            </button>
          </form>

           {/* SOPORTE */}
          <p className="register-text">
            ¿Necesitas ayuda?
            <Link to="/soporte" className="ms-1">
              Contacta a soporte
            </Link>
          </p>
 
          {/* REGISTRO */}
          <p className="register-text">
            ¿No tienes cuenta?
            <Link to="/registro" className="ms-1">
              Regístrate
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;