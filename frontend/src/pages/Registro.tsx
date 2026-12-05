import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router";

import "../styles/styles.css";
import authService from "../services/auth.service";
import { TIPOS_DOCUMENTO } from "../types/usuario";
import { mensajeError } from "../utils/errores";
import Logo from "../components/ui/Logo";

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Registro() {
  const navigate = useNavigate();

  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [documento, setDocumento] = useState("");
  const [idTipoDoc, setIdTipoDoc] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [verPassword, setVerPassword] = useState(false);
  const [codigoInstitucion, setCodigoInstitucion] = useState("");

  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [cargando, setCargando] = useState(false);

  // Redirige al login tras el éxito; se cancela si el usuario se va antes.
  const temporizador = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  function validar(): string {
    if (!idTipoDoc) return "Selecciona el tipo de documento";
    if (!CORREO.test(correo.trim())) return "Escribe un correo válido";
    if (password.length < 8) return "La contraseña debe tener al menos 8 caracteres";
    if (password.length > 72) return "La contraseña no puede superar 72 caracteres";
    if (password !== confirmarPassword) return "Las contraseñas no coinciden";
    return "";
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMensajeExito("");

    const msg = validar();
    if (msg) {
      setError(msg);
      return;
    }

    setCargando(true);
    try {
      const resultado = await authService.registro({
        nombres: nombres.trim(),
        apellidos: apellidos.trim(),
        documento: documento.trim(),
        id_tipo_doc: Number(idTipoDoc),
        correo: correo.trim(),
        password,
        codigo_institucion: codigoInstitucion.trim(),
      });

      setMensajeExito(resultado.message || "Registro exitoso. Ahora inicia sesión.");
      temporizador.current = window.setTimeout(() => navigate("/login", { replace: true }), 1800);
    } catch (err) {
      setError(await mensajeError(err, "Error al registrar usuario"));
      setCargando(false);
    }
    // En éxito se deja `cargando` activo para evitar un segundo envío.
  }

  return (
    <section className="register-container">
      <div className="register-card">
        {/* IZQUIERDA */}
        <div className="register-left">
          <div className="mb-3">
            <Link to="/">
              <Logo size="lg" light />
            </Link>
          </div>
          <h1>Únete a SGV</h1>
          <p>Crea tu cuenta como Administrador o Docente de tu institución.</p>
          <img src="https://cdn-icons-png.flaticon.com/512/4207/4207247.png" alt="Registro" />
        </div>

        {/* DERECHA */}
        <div className="register-right">
          <h2>Crear Cuenta</h2>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          {mensajeExito && (
            <div className="alert alert-success" role="status">
              {mensajeExito}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* NOMBRES Y APELLIDOS */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label" htmlFor="reg-nombres">Nombres</label>
                <input id="reg-nombres" type="text" className="form-control" placeholder="Ingrese nombres"
                  maxLength={100} autoFocus value={nombres} onChange={(e) => setNombres(e.target.value)} required />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label" htmlFor="reg-apellidos">Apellidos</label>
                <input id="reg-apellidos" type="text" className="form-control" placeholder="Ingrese apellidos"
                  maxLength={100} value={apellidos} onChange={(e) => setApellidos(e.target.value)} required />
              </div>
            </div>

            {/* TIPO DE DOCUMENTO Y DOCUMENTO */}
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label" htmlFor="reg-tipo">Tipo doc.</label>
                <select id="reg-tipo" className="form-select" value={idTipoDoc}
                  onChange={(e) => setIdTipoDoc(e.target.value)} required>
                  <option value="">--</option>
                  {TIPOS_DOCUMENTO.map((t) => (
                    <option key={t.id} value={t.id} title={t.nombre}>{t.sigla}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-8 mb-3">
                <label className="form-label" htmlFor="reg-documento">Número de documento</label>
                <input id="reg-documento" type="text" className="form-control" placeholder="Ingrese documento"
                  maxLength={20} value={documento} onChange={(e) => setDocumento(e.target.value)} required />
              </div>
            </div>

            {/* CORREO */}
            <div className="mb-3">
              <label className="form-label" htmlFor="reg-correo">Correo electrónico</label>
              <input id="reg-correo" type="email" className="form-control" placeholder="Ingrese correo"
                autoComplete="username" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
            </div>

            {/* CONTRASEÑAS */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label" htmlFor="reg-password">Contraseña</label>
                <input id="reg-password" type={verPassword ? "text" : "password"} className="form-control"
                  placeholder="Mínimo 8 caracteres" autoComplete="new-password" maxLength={72}
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label" htmlFor="reg-confirmar">Confirmar contraseña</label>
                <div className="input-group">
                  <input id="reg-confirmar" type={verPassword ? "text" : "password"} className="form-control"
                    placeholder="Confirmar contraseña" autoComplete="new-password" maxLength={72}
                    value={confirmarPassword} onChange={(e) => setConfirmarPassword(e.target.value)} required />
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setVerPassword((v) => !v)}
                    aria-label={verPassword ? "Ocultar contraseñas" : "Mostrar contraseñas"}>
                    <i className={`fa-solid ${verPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                  </button>
                </div>
              </div>
            </div>

            {/* CÓDIGO DE INSTITUCIÓN */}
            <div className="mb-3">
              <label className="form-label" htmlFor="reg-codigo">Código de institución</label>
              <input id="reg-codigo" type="text" className="form-control"
                placeholder="Ingrese el código de su institución" value={codigoInstitucion}
                onChange={(e) => setCodigoInstitucion(e.target.value)} required />
            </div>

            {/* REGISTRARSE */}
            <button type="submit" className="register-btn-full d-block text-center w-100 border-0" disabled={cargando}>
              {cargando ? "Registrando..." : "Registrarse"}
            </button>
          </form>

          {/* LOGIN */}
          <p className="login-text">
            ¿Ya tienes cuenta?
            <Link to="/login" className="ms-1">
              Inicia sesión
            </Link>
          </p></div>
      </div>
    </section>
  );
}

export default Registro;