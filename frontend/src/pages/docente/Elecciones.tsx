import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";

import { useTituloPagina } from "../../context/PaginaContext";
import eleccionService from "../../services/eleccion.service";
import type { EleccionOut } from "../../types/eleccion";
import Panel from "../../components/ui/Panel";
import EtapaBadge from "../../components/elecciones/EtapaBadge";
import Alerta from "../../components/feedback/Alerta";
import Cargando from "../../components/feedback/Cargando";
import EstadoVacio from "../../components/feedback/EstadoVacio";
import { formatearFecha } from "../../utils/fechas";
import { mensajeError } from "../../utils/errores";

import "../../styles/elecciones.css";

/** Elecciones del docente: solo lectura + acceso a la moderación. */
function EleccionesDocente() {
  useTituloPagina("Elecciones", "Consulta las votaciones y modera candidaturas");

  const [elecciones, setElecciones] = useState<EleccionOut[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      const lista = await eleccionService.listar();
      setElecciones([...lista].sort((a, b) => b.id_eleccion - a.id_eleccion));
    } catch (err) {
      setError(await mensajeError(err, "No se pudieron cargar las elecciones."));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    void cargar();
  }, [cargar]);

  return (
    <Panel title="Listado de elecciones">
      {error && (
        <Alerta tono="error">
          {error}{" "}
          <button type="button" className="btn btn-sm btn-outline-danger ms-2" onClick={() => void cargar()}>Reintentar</button>
        </Alerta>
      )}

      {cargando ? (
        <Cargando texto="Cargando elecciones..." />
      ) : elecciones.length === 0 && !error ? (
        <EstadoVacio icono="fa-solid fa-check-to-slot" titulo="Aún no hay elecciones" />
      ) : (
        elecciones.length > 0 && (
          <div className="tabla-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Elección</th><th>Etapa</th><th>Postulación</th><th>Votación</th><th></th></tr>
              </thead>
              <tbody>
                {elecciones.map((e) => (
                  <tr key={e.id_eleccion}>
                    <td><strong>{e.titulo}</strong></td>
                    <td><EtapaBadge etapa={e.etapa} /></td>
                    <td className="celda-fechas">
                      <span>{formatearFecha(e.fecha_inicio_inscripcion)}</span>
                      <span>{formatearFecha(e.fecha_fin_inscripcion)}</span>
                    </td>
                    <td className="celda-fechas">
                      <span>{formatearFecha(e.fecha_inicio)}</span>
                      <span>{formatearFecha(e.fecha_fin)}</span>
                    </td>
                    <td>
                      <Link to={`/docente/elecciones/${e.id_eleccion}`} className="btn btn-sm btn-outline-secondary">Ver y moderar</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </Panel>
  );
}

export default EleccionesDocente;