import { useState } from "react";
import { toast } from "react-toastify";

type Equipo = {
  id: number;
  nombre: string;
  disponible: boolean;
  descripcion?: string;
};

const Home = () => {
  const [fecha, setFecha] = useState<string>("");
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [loadingConsulta, setLoadingConsulta] = useState(false);
  const [loadingReservaId, setLoadingReservaId] = useState<number | null>(null);
  const [error, setError] = useState<string>("");

  // GET /equipos?fecha=YYYY-MM-DD -> [{ id, nombre, disponible }]
  const consultarDisponibilidad = async () => {
    if (!fecha) {
      toast.warn("Selecciona una fecha");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Debes iniciar sesión");
      return;
    }

    const controller = new AbortController();
    const qs = new URLSearchParams({ fecha });

    setError("");
    setLoadingConsulta(true);
    try {
      // const token = localStorage.getItem("token") ?? "";
      const res = await fetch(`http://localhost:3077/api/auth/reservas/disponibilidad?fecha=${fecha}`, {
        method: "GET",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
        signal: controller.signal,
      });

      const body = await res.json().catch(() => null);

      if (!res.ok) {
        const msg = await safeMessage(res, "No se pudo consultar la disponibilidad");
        throw new Error(msg);
      }

      const lista: Equipo[] =
        Array.isArray(body) ? body :
          Array.isArray(body?.equipos) ? body.equipos :
            Array.isArray(body?.data) ? body.data :
              [];

      if (!Array.isArray(lista)) {
        console.warn("Respuesta inesperada de /equipos/disponibilidad:", body);
      }

      setEquipos(lista);
    } catch (err: any) {
      setError(err.message || "Error al consultar");
      toast.error(err.message || "Error al consultar");
    } finally {
      setLoadingConsulta(false);
    }
  };

  // POST /reservas { id_equipo, fecha_reserva }
  // const reservar = async (id_equipo: number) => {
  //   if (!fecha) {
  //     toast.warn("Selecciona una fecha antes de reservar");
  //     return;
  //   }
  //   setLoadingReservaId(id_equipo);
  //   try {
  //     const token = localStorage.getItem("token") ?? "";
  //     const res = await fetch(`${API_BASE}/reservas`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: token ? `Bearer ${token}` : "",
  //       },
  //       body: JSON.stringify({ id_equipo, fecha_reserva: fecha }),
  //     });
  //     if (!res.ok) {
  //       const msg = await safeMessage(res, "No se pudo crear la reserva");
  //       throw new Error(msg);
  //     }
  //     toast.success("Reserva creada ✅");

  //     // Actualiza estado local (equipo ya no disponible)
  //     setEquipos((prev) =>
  //       prev.map((e) => (e.id === id_equipo ? { ...e, disponible: false } : e))
  //     );
  //   } catch (err: any) {
  //     // Maneja errores de unicidad del reto (usuario o equipo ya reservado ese día)
  //     const msg = err?.message || "Error al reservar";
  //     if (msg.toLowerCase().includes("usuario") && msg.toLowerCase().includes("fecha")) {
  //       toast.error("Ya tienes una reserva para ese día");
  //     } else if (msg.toLowerCase().includes("equipo") && msg.toLowerCase().includes("fecha")) {
  //       toast.error("El equipo ya está reservado ese día");
  //     } else {
  //       toast.error(msg);
  //     }
  //   } finally {
  //     setLoadingReservaId(null);
  //   }
  // };

  return (
    <div className="container py-4">
      <h2 className="mb-3">Consulta de Equipos</h2>

      <div className="card shadow-sm mb-4">
        <div className="card-body d-flex gap-3 align-items-end flex-wrap">
          <div>
            <label className="form-label mb-1">Fecha</label>
            <input
              type="date"
              className="form-control"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={consultarDisponibilidad}
            disabled={!fecha || loadingConsulta}
          >
            {loadingConsulta ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" /> Consultando...
              </>
            ) : (
              "Consultar disponibilidad"
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">Resultados</h5>

          {!Array.isArray(equipos) || equipos.length === 0 ? (
            <p className="text-muted">No hay equipos para mostrar. Selecciona una fecha y consulta.</p>
          ) : (
            <ul className="list-group">
              {equipos.map((eq) => (
                <li key={eq.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-semibold">{eq.nombre}</div>
                    <small className={eq.disponible ? "text-success" : "text-danger"}>
                      {eq.disponible ? "Disponible" : "No disponible"}
                    </small>
                  </div>

                  <button
                    className="btn btn-success"
                    disabled={!eq.disponible || loadingReservaId === eq.id}
                  >
                    {loadingReservaId === eq.id ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" /> Reservando...
                      </>
                    ) : (
                      "Reservar"
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;

// Utilidad para leer mensaje de error seguro
async function safeMessage(res: Response, fallback: string) {
  try {
    const data = await res.json();
    return (data as any)?.message || fallback;
  } catch {
    return fallback;
  }
}
