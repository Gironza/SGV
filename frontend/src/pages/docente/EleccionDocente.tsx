import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { useTituloPagina } from "../../context/PaginaContext";
import eleccionService from "../../services/eleccion.service";
import type { EleccionOut } from "../../types/eleccion";
import ResumenEleccion from "../../components/elecciones/ResumenEleccion";
import ModeracionCandidaturas from "../../components/candidaturas/ModeracionCandidaturas";
import Cargando from "../../components/feedback/Cargando";
import EstadoVacio from "../../components/feedback/EstadoVacio";
import { mensajeError } from "../../utils/errores";

/** Detalle de una elección para el docente: resumen + moderación. */
function EleccionDocente() {
  const { id } = useParams();
  const idEleccion = Number(id);
  const navigate = useNavigate();

  const [eleccion, setEleccion] = useState<EleccionOut | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useTituloPagina(eleccion?.titulo ?? "Elección", "Candidaturas y moderación", "/docente/elecciones");

  useEffect(() => {
    let activo = true;
    if (!Number.isInteger(idEleccion) || idEleccion <= 0) {
      setError("La dirección de la elección no es válida.");
      setCargando(false);
      return;
    }
    eleccionService
      .obtener(idEleccion)
      .then((e) => activo && setEleccion(e))
      .catch(async (err) => activo && setError(await mensajeError(err, "No se pudo cargar la elección.")))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [idEleccion]);

  if (cargando) return <div className="panel-box"><Cargando texto="Cargando elección..." /></div>;

  if (error || !eleccion) {
    return (
      <div className="panel-box">
        <EstadoVacio icono="fa-solid fa-circle-exclamation" titulo="No se pudo abrir la elección" descripcion={error}>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => navigate("/docente/elecciones")}>
            Volver a la lista
          </button>
        </EstadoVacio>
      </div>
    );
  }

  return (
    <>
      <div className="panel-box" style={{ padding: 20 }}>
        <ResumenEleccion eleccion={eleccion} />
      </div>
      <ModeracionCandidaturas idEleccion={eleccion.id_eleccion} />
    </>
  );
}

export default EleccionDocente;