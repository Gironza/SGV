import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import "../styles/styles.css";
import { useAuth } from "../context/AuthContext";
import { ROL_HOME } from "../config/navigation";
import { idRolToRol } from "../types";
import authService from "../services/auth.service";
import { mensajeError } from "../utils/errores";
import Logo from "../components/ui/Logo";

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Formulario de contacto con soporte. Funciona con o sin sesión; si hay
 *  sesión, se rellenan el nombre y el correo. */
function Soporte() {
  const { usuario } = useAuth();

  const [nombre, setNombre] = useState(usuario ? `${usuario.nombre} ${usuario.apellido}` : "");
  const [correo, setCorreo] = useState(usuario?.correo ?? "");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState("");
  const [cargando, setCargando] = useState(false);

  const volverA = usuario ? ROL_HOME[idRolToRol(usuario.id_rol)] : "/login";

  function validar(): string {
    if (!nombre.trim()) return "Escribe tu nombre";
    if (!CORREO.test(correo.trim())) return "Escribe un correo válido";
    if (asunto.trim().length < 3) return "El asunto debe tener al menos 3 caracteres";
    if (mensaje.trim().length < 10) return "El mensaje debe tener al menos 10 caracteres";
    return "";
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = validar();
    setError(msg);
    if (msg) return;

    setCargando(true);
    try {
      const r = await authService.soporte({
        nombre: nombre.trim(),
        correo: correo.trim(),
        asunto: asunto.trim(),
        mensaje: mensaje.trim(),
      });
      setEnviado(r.message || "Recibimos tu mensaje. Te responderemos pronto al correo indicado.");
      setAsunto("");
      setMensaje("");
    } catch (err) {
      setError(await mensajeError(err, "No se pudo enviar el mensaje"));
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="login-container">
      <div className="login-card">
        <div className="login-left">
          <Logo size="lg" light />
          <p>¿Tienes un problema o una duda con el sistema? Escríbenos y te ayudaremos.</p>
        </div>

        <div className="login-right">
          <h2>Soporte</h2>

          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          {enviado ? (
            <>
              <div className="alert alert-success" role="status">{enviado}</div>
              <p className="register-text">
                <button type="button" className="btn btn-link p-0" onClick={() => setEnviado("")}>
                  Enviar otro mensaje
                </button>
              </p>
              <p className="register-text"><Link to={volverA}>{usuario ? "Volver a mi panel" : "Volver a iniciar sesión"}</Link></p>
            </>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label" htmlFor="sop-nombre">Nombre</label>
                  <input id="sop-nombre" className="form-control" maxLength={100} autoFocus
                    value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label" htmlFor="sop-correo">Correo</label>
                  <input id="sop-correo" type="email" className="form-control" autoComplete="email"
                    value={correo} onChange={(e) => setCorreo(e.target.value)} required />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="sop-asunto">Asunto</label>
                <input id="sop-asunto" className="form-control" maxLength={150} placeholder="Ej. No puedo iniciar sesión"
                  value={asunto} onChange={(e) => setAsunto(e.target.value)} required />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="sop-mensaje">Mensaje</label>
                <textarea id="sop-mensaje" className="form-control" rows={5} maxLength={2000}
                  placeholder="Cuéntanos qué está pasando..." value={mensaje} onChange={(e) => setMensaje(e.target.value)} required />
                <small className="text-muted d-block text-end">{mensaje.length}/2000</small>
              </div>

              <button type="submit" className="login-btn d-block text-center w-100 border-0" disabled={cargando}>
                {cargando ? "Enviando..." : "Enviar mensaje"}
              </button>

              <p className="register-text"><Link to={volverA}>{usuario ? "Volver a mi panel" : "Volver a iniciar sesión"}</Link></p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Soporte;