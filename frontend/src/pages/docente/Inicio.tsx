import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";

import { useAuth } from "../../context/AuthContext";
import { useTituloPagina } from "../../context/PaginaContext";
import eleccionService from "../../services/eleccion.service";
import candidatoService from "../../services/candidato.service";
import type { EleccionOut } from "../../types/eleccion";
import { ESTADO_CANDIDATURA } from "../../types/candidatura";
import Panel from "../../components/ui/Panel";
import StatCard from "../../components/ui/StatCard";
import Badge from "../../components/ui/Badge";
import Alerta from "../../components/feedback/Alerta";
import Cargando from "../../components/feedback/Cargando";
import EstadoVacio from "../../components/feedback/EstadoVacio";
import { faseDe, type Fase } from "../../utils/etapa";
import { mensajeError } from "../../utils/errores";

import "../../styles/dashboard.css";

interface Pendiente {
  eleccion: EleccionOut;
  pendientes: number;
  retiros: number;
}

const CON_CANDIDATURAS: Fase[] = ["postulacion", "moderacion", "votacion", "pausada"];

function DocenteInicio() {
  const { usuario } = useAuth();
  useTituloPagina(`¡Bienvenido, ${usuario?.nombre ?? "Docente"}!`, "Resumen de las votaciones de tu institución");

  const [elecciones, setElecciones] = useState<EleccionOut[]>([]);
  const [pendientes, setPendientes] = useState<Pendiente[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      const lista = await eleccionService.listar();
      setElecciones(lista);
      const res = await Promise.allSettled(
        lista
          .filter((e) => CON_CANDIDATURAS.includes(faseDe(e)))
          .map(async (e): Promise<Pendiente> => {
            const cands = await candidatoService.listarGestion(e.id_eleccion);
            return {
              eleccion: e,
              pendientes: cands.filter((c) => c.id_estado_candidatura === ESTADO_CANDIDATURA.PENDIENTE).length,
              retiros: cands.filter((c) => c.id_estado_candidatura === ESTADO_CANDIDATURA.RETIRO_SOLICITADO).length,
            };
          })
      );
      setPendientes(
        res.flatMap((r) => (r.status === "fulfilled" ? [r.value] : [])).filter((p) => p.pendientes > 0 || p.retiros > 0)
      );
    } catch (err) {
      setError(await mensajeError(err, "No se pudo cargar el resumen."));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    void cargar();
  }, [cargar]);

  if (cargando) return <div className="panel-box"><Cargando texto="Cargando resumen..." /></div>;

  if (error) {
    return (
      <div className="panel-box">
        <EstadoVacio icono="fa-solid fa-circle-exclamation" titulo="No se pudo cargar el resumen" descripcion={error}>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => void cargar()}>Reintentar</button>
        </EstadoVacio>
      </div>
    );
  }

  const fases = elecciones.map(faseDe);
  const vigentes = fases.filter((f) => f !== "finalizada").length;
  const enVotacion = fases.filter((f) => f === "votacion" || f === "pausada").length;
  const porModerar = pendientes.reduce((s, p) => s + p.pendientes + p.retiros, 0);

  return (
    <>
      <div className="stat-grid">
        <StatCard icon="fa-solid fa-list" label="Elecciones vigentes" value={vigentes} />
        <StatCard icon="fa-solid fa-box-archive" label="En votación" value={enVotacion} />
        <StatCard icon="fa-solid fa-user-check" label="Candidaturas por moderar" value={porModerar} />
      </div>

      {porModerar > 0 && (
        <Alerta tono="aviso">
          Hay <strong>{porModerar}</strong> {porModerar === 1 ? "candidatura" : "candidaturas"} esperando tu revisión.
        </Alerta>
      )}

      <Panel title="Pendientes por moderar">
        {pendientes.length === 0 ? (
          <EstadoVacio icono="fa-solid fa-circle-check" titulo="Todo al día" descripcion="No hay candidaturas ni retiros pendientes." />
        ) : (
          <ul className="dash-lista">
            {pendientes.map((p) => (
              <li key={p.eleccion.id_eleccion}>
                <div className="dash-item-info">
                  <strong>{p.eleccion.titulo}</strong>
                  <div className="dash-badges">
                    {p.pendientes > 0 && <Badge tone="warning">{p.pendientes} {p.pendientes === 1 ? "pendiente" : "pendientes"}</Badge>}
                    {p.retiros > 0 && <Badge tone="info">{p.retiros} {p.retiros === 1 ? "retiro solicitado" : "retiros solicitados"}</Badge>}
                  </div>
                </div>
                <Link to={`/docente/elecciones/${p.eleccion.id_eleccion}`} className="btn btn-sm btn-outline-secondary">Moderar</Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}

export default DocenteInicio;