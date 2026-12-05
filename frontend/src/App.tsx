import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import RutaProtegida from "./routes/RutaProtegida";
import RutaPublica from "./routes/RutaPublica";
import AppLayout from "./components/layout/AppLayout";

// Públicas
import Inicio from "./pages/inicio";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Soporte from "./pages/Soporte";
import RecuperarContrasena from "./pages/RecuperarContrasena";
import RestablecerContrasena from "./pages/RestablecerContrasena";
import NoEncontrada from "./pages/NoEncontrada";

// Compartida
import Cuenta from "./pages/Cuenta";

// Admin
import Dashboard from "./pages/admin/Dashboard";
import Elecciones from "./pages/admin/Elecciones";
import EleccionNueva from "./pages/admin/EleccionNueva";
import EleccionDetalle from "./pages/admin/EleccionDetalle";
import Resultados from "./pages/admin/Resultados";
import ResultadoDetalle from "./pages/admin/ResultadoDetalle";
import Usuarios from "./pages/admin/Usuarios";
import Institucion from "./pages/admin/Institucion";

// Docente
import DocenteInicio from "./pages/docente/Inicio";
import EleccionesDocente from "./pages/docente/Elecciones";
import EleccionDocente from "./pages/docente/EleccionDocente";
import EstudiantesDocente from "./pages/docente/Estudiantes";
import ResultadosDocente from "./pages/docente/Resultados";
import ResultadoDetalleDocente from "./pages/docente/ResultadoDetalle";

// Estudiante
import EstudianteInicio from "./pages/estudiante/Inicio";
import EleccionesEstudiante from "./pages/estudiante/Elecciones";
import EleccionEstudiante from "./pages/estudiante/EleccionEstudiante";
import EstudianteHistorial from "./pages/EstudianteHistorial";

// Roles: Administrador(1), Docente(2), Estudiante(3).
// Un solo layout (AppLayout) protegido para los 3 roles; dentro, cada panel
// se protege con su rol. /cuenta es común.
function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            {/* PÚBLICAS */}
            <Route path="/" element={<Inicio />} />
            <Route path="/login" element={<RutaPublica><Login /></RutaPublica>} />
            <Route path="/registro" element={<RutaPublica><Registro /></RutaPublica>} />
            <Route path="/soporte" element={<Soporte />} />
            <Route path="/recuperar" element={<RutaPublica><RecuperarContrasena /></RutaPublica>} />
            {/* El backend arma el enlace del correo como /restablecer-contrasena?token=... */}
            <Route path="/restablecer-contrasena" element={<RutaPublica><RestablecerContrasena /></RutaPublica>} />
            <Route path="/restablecer" element={<RutaPublica><RestablecerContrasena /></RutaPublica>} />

            {/* PRIVADAS: shell compartido */}
            <Route element={<RutaProtegida rolesPermitidos={[1, 2, 3]}><AppLayout /></RutaProtegida>}>
              <Route path="/cuenta" element={<Cuenta />} />

              {/* ADMIN */}
              <Route path="/admin" element={<RutaProtegida rolesPermitidos={[1]} />}>
                <Route index element={<Dashboard />} />
                <Route path="elecciones" element={<Elecciones />} />
                <Route path="elecciones/nueva" element={<EleccionNueva />} />
                <Route path="elecciones/:id" element={<EleccionDetalle />} />
                <Route path="usuarios" element={<Usuarios />} />
                <Route path="resultados" element={<Resultados />} />
                <Route path="resultados/:id" element={<ResultadoDetalle />} />
                <Route path="institucion" element={<Institucion />} />
              </Route>

              {/* DOCENTE */}
              <Route path="/docente" element={<RutaProtegida rolesPermitidos={[2]} />}>
                <Route index element={<DocenteInicio />} />
                <Route path="elecciones" element={<EleccionesDocente />} />
                <Route path="elecciones/:id" element={<EleccionDocente />} />
                <Route path="estudiantes" element={<EstudiantesDocente />} />
                <Route path="resultados" element={<ResultadosDocente />} />
                <Route path="resultados/:id" element={<ResultadoDetalleDocente />} />
              </Route>

              {/* ESTUDIANTE */}
              <Route path="/estudiante" element={<RutaProtegida rolesPermitidos={[3]} />}>
                <Route index element={<EstudianteInicio />} />
                <Route path="elecciones" element={<EleccionesEstudiante />} />
                <Route path="elecciones/:id" element={<EleccionEstudiante />} />
                <Route path="historial" element={<EstudianteHistorial />} />
              </Route>

              {/* 404 dentro del shell */}
              <Route path="*" element={<NoEncontrada />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;