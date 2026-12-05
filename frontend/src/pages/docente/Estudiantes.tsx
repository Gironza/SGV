import { useTituloPagina } from "../../context/PaginaContext";
import GestionUsuarios from "../../components/usuarios/GestionUsuarios";
import { ROL } from "../../types/usuario";

/** El docente ve estudiantes y puede cambiar su curso y su estado
 *  (no crea, edita ni elimina; lo decide además el backend). */
function EstudiantesDocente() {
  useTituloPagina("Estudiantes", "Consulta, cambia el curso y activa o desactiva");
  return <GestionUsuarios rolFijo={ROL.ESTUDIANTE} />;
}

export default EstudiantesDocente;