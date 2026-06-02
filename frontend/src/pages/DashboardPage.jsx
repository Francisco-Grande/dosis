import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { axios } from "../api/index.js";
import { useAuth } from "../contexts/index.js";
import { RecetaCard } from "../components/index.js";

const DashboardPage = () => {
  const { user } = useAuth();
  const [recetas, setRecetas] = useState([]);

  useEffect(() => {
    axios.get("/recetas")
      .then((res) => setRecetas(res.data.slice(0, 5)))
      .catch(console.error);
  }, []);

  const handleEliminar = async (id) => {
    if (!confirm("¿Eliminar receta?")) return;
    await axios.delete(`/recetas/${id}`);
    setRecetas(recetas.filter((r) => r._id !== id));
  };

  return (
    <main className="page">
      <section className="page-header">
        <div>
          <span className="eyebrow">Panel clínico</span>
          <h1>Bienvenido, {user?.nombre}</h1>
          <p>Resumen de actividad reciente y acceso rápido a recetas.</p>
        </div>
        <Link className="button" to="/recetas/nueva">+ Nueva receta</Link>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Recetas recientes</span>
          <strong>{recetas.length}</strong>
        </article>
        <article className="stat-card stat-card-green">
          <span>Estado del sistema</span>
          <strong>Activo</strong>
        </article>
      </section>

      <section className="section-block">
        <div className="section-title">
          <h2>Últimas recetas</h2>
          <Link to="/historial">Ver historial completo</Link>
        </div>
        {recetas.length === 0 ? (
          <p className="empty-state">No hay recetas aún.</p>
        ) : (
          <div className="cards-list">
            {recetas.map((r) => (
              <RecetaCard key={r._id} receta={r} onEliminar={handleEliminar} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default DashboardPage;
