import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";

import { useTituloPagina } from "../../context/PaginaContext";
import eleccionService from "../../services/eleccion.service";
import type { EleccionOut } from "../../types/eleccion";
import Panel from "../../components/ui/Panel";
import Alerta from "../../components/feedback/Alerta";
import Cargando from "../../components/feedback/Cargando";
import EstadoVacio from "../../components/feedback/EstadoVacio";
import { esFinalizada } from "../../utils/etapa";
import { formatearFecha } from "../../utils/fechas";
import { mensajeError } from "../../utils/errores";

import "../../styles/elecciones.css";

/** Selector del docente: solo elecciones finalizadas. */
function ResultadosDocente() {
  useTituloPagina("Resultados", "Elecciones finalizadas");

  const [elecciones, setElecciones] = useState<EleccionOut[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      const todas = await eleccionService.listar();
      setElecciones(todas.filter(esFinalizada).sort((a, b) => b.fecha_fin.localeCompare(a.fecha_fin)));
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
    <Panel title="Elecciones finalizadas">
      {error && (
        <Alerta tono="error">
          {error}{" "}
          <button type="button" className="btn btn-sm btn-outline-danger ms-2" onClick={() => void cargar()}>Reintentar</button>
        </Alerta>
      )}

      {cargando ? (
        <Cargando texto="Cargando elecciones..." />
      ) : elecciones.length === 0 && !error ? (
        <EstadoVacio icono="fa-solid fa-chart-pie" titulo="Aún no hay resultados" descripcion="Aparecerán aquí cuando una elección finalice." />
      ) : (
        elecciones.length > 0 && (
          <div className="tabla-scroll">
            <table className="data-table">
              <thead>
                <tr><th>Elección</th><th>Cerró</th><th></th></tr>
              </thead>
              <tbody>
                {elecciones.map((e) => (
                  <tr key={e.id_eleccion}>
                    <td><strong>{e.titulo}</strong></td>
                    <td className="celda-cursos">{formatearFecha(e.fecha_fin)}</td>
                    <td>
                      <Link to={`/docente/resultados/${e.id_eleccion}`} className="btn btn-sm btn-outline-secondary">Ver resultados</Link>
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

export default ResultadosDocente;