import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import "../styles/styles.css";
import authService from "../services/auth.service";
import { mensajeError } from "../utils/errores";
import Logo from "../components/ui/Logo";

/** Destino del enlace del correo: /restablecer?token=... */
function RestablecerContrasena() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";

  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [ver, setVer] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const temporizador = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (nueva.length < 8) return setError("La contraseña debe tener al menos 8 caracteres");
    if (nueva.length > 72) return setError("La contraseña no puede superar 72 caracteres");
    if (nueva !== confirmar) return setError("Las contraseñas no coinciden");

    setCargando(true);
    try {
      const r = await authService.restablecer(token, nueva);
      setExito(r.message || "Contraseña actualizada. Ya puedes iniciar sesión.");
      temporizador.current = window.setTimeout(() => navigate("/login", { replace: true }), 1800);
    } catch (err) {
      setError(await mensajeError(err, "No se pudo restablecer la contraseña"));
      setCargando(false);
    }
  }

  return (
    <section className="login-container">
      <div className="login-card">
        <div className="login-left">
          <Logo size="lg" light />
          <p>Crea una nueva contraseña para tu cuenta.</p>
        </div>

        <div className="login-right">
          <h2>Nueva contraseña</h2>

          {!token ? (
            <>
              <div className="alert alert-warning" role="alert">
                El enlace no es válido o está incompleto. Solicita uno nuevo.
              </div>
              <p className="register-text"><Link to="/recuperar">Solicitar un nuevo enlace</Link></p>
            </>
          ) : (
            <>
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error} <Link to="/recuperar" className="ms-1">Solicitar un nuevo enlace</Link>
                </div>
              )}
              {exito && <div className="alert alert-success" role="status">{exito}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label" htmlFor="res-nueva">Nueva contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="fa-solid fa-lock"></i></span>
                    <input id="res-nueva" type={ver ? "text" : "password"} className="form-control"
                      placeholder="Mínimo 8 caracteres" autoComplete="new-password" maxLength={72} autoFocus
                      value={nueva} onChange={(e) => setNueva(e.target.value)} required />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="res-confirmar">Confirmar contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text"><i className="fa-solid fa-lock"></i></span>
                    <input id="res-confirmar" type={ver ? "text" : "password"} className="form-control"
                      placeholder="Repite la contraseña" autoComplete="new-password" maxLength={72}
                      value={confirmar} onChange={(e) => setConfirmar(e.target.value)} required />
                    <button type="button" className="btn btn-outline-secondary" onClick={() => setVer((v) => !v)}
                      aria-label={ver ? "Ocultar contraseñas" : "Mostrar contraseñas"}>
                      <i className={`fa-solid ${ver ? "fa-eye-slash" : "fa-eye"}`}></i>
                    </button>
                  </div>
                </div>

                <button type="submit" className="login-btn d-block text-center w-100 border-0" disabled={cargando || !!exito}>
                  {cargando ? "Guardando..." : "Cambiar contraseña"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default RestablecerContrasena;