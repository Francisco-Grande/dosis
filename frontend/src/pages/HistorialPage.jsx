import { useState, useEffect } from "react";
import { axios } from "../api/index.js";
import { RecetaCard } from "../components/index.js";

const HistorialPage = () => {
  const [recetas, setRecetas] = useState([]);

  useEffect(() => {
    axios.get("/recetas")
      .then((res) => setRecetas(res.data))
      .catch(console.error);
  }, []);

  const handleEliminar = async (id) => {
    if (!confirm("¿Eliminar receta?")) return;
    await axios.delete(`/recetas/${id}`);
    setRecetas(recetas.filter((r) => r._id !== id));
  };

  return (
    <main className="page">
      <section className="page-header compact">
        <div>
          <span className="eyebrow">Archivo médico</span>
          <h1>Historial de recetas</h1>
          <p>Consulta todas las recetas registradas en el sistema.</p>
        </div>
      </section>
      {recetas.length === 0 ? (
        <p className="empty-state">No hay recetas registradas.</p>
      ) : (
        <div className="cards-list">
          {recetas.map((r) => (
            <RecetaCard key={r._id} receta={r} onEliminar={handleEliminar} />
          ))}
        </div>
      )}
    </main>
  );
};

export default HistorialPage;
