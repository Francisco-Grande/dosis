import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { axios } from "../api/index.js";
import { RecetaForm } from "../components/index.js";

const EditarRecetaPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [receta, setReceta] = useState(null);

  useEffect(() => {
    axios.get(`/recetas/${id}`)
      .then((res) => setReceta(res.data))
      .catch(() => navigate("/historial"));
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    await axios.put(`/recetas/${id}`, data);
    navigate("/historial");
  };

  if (!receta) return <p className="spinner">Cargando...</p>;

  return (
    <main className="page">
      <section className="page-header compact">
        <div>
          <span className="eyebrow">Actualización</span>
          <h1>Editar receta</h1>
          <p>Revisa y actualiza la información clínica de la receta.</p>
        </div>
      </section>
      <RecetaForm initialData={receta} onSubmit={handleSubmit} />
    </main>
  );
};

export default EditarRecetaPage;
