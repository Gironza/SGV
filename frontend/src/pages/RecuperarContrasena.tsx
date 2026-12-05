import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import "../styles/styles.css";
import authService from "../services/auth.service";
import { mensajeError } from "../utils/errores";
import Logo from "../components/ui/Logo";

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RecuperarContrasena() {
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState("");
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!CORREO.test(correo.trim())) {
      setError("Escribe un correo válido");
      return;
    }
    setCargando(true);
    try {
      const r = await authService.recuperar(correo.trim());
      setEnviado(
        r.message || "Si el correo está registrado, te enviaremos un enlace para restablecer tu contraseña."
      );
    } catch (err) {
      setError(await mensajeError(err, "No se pudo enviar la solicitud"));
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="login-container">
      <div className="login-card">
        <div className="login-left">
            <Link to="/">
                <Logo size="lg" light />
            </Link>
          <p>Te enviaremos un enlace a tu correo para que puedas crear una nueva contraseña.</p>
        </div>

        <div className="login-right">
          <h2>Recuperar contraseña</h2>

          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          {enviado ? (
            <>
              <div className="alert alert-success" role="status">{enviado}</div>
              <p className="register-text">
                Revisa también la carpeta de spam. El enlace tiene una duración limitada.
              </p>
              <p className="register-text">
                <Link to="/login">Volver a iniciar sesión</Link>
              </p>
            </>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="rec-correo">Correo electrónico</label>
                <div className="input-group">
                  <span className="input-group-text"><i className="fa-solid fa-envelope"></i></span>
                  <input id="rec-correo" type="email" className="form-control" placeholder="Ingrese su correo"
                    autoComplete="username" autoFocus value={correo} onChange={(e) => setCorreo(e.target.value)} required />
                </div>
              </div>

              <button type="submit" className="login-btn d-block text-center w-100 border-0" disabled={cargando}>
                {cargando ? "Enviando..." : "Enviar enlace"}
              </button>

              <p className="register-text">
                <Link to="/login">Volver a iniciar sesión</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default RecuperarContrasena;