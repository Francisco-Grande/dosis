import { useNavigate } from "react-router-dom";
import { axios } from "../api/index.js";
import { RecetaForm } from "../components/index.js";

const NuevaRecetaPage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await axios.post("/recetas", data);
    navigate("/historial");
  };

  return (
    <main className="page">
      <section className="page-header compact">
        <div>
          <span className="eyebrow">Prescripción</span>
          <h1>Nueva receta</h1>
          <p>Captura los datos del paciente y tratamiento indicado.</p>
        </div>
      </section>
      <RecetaForm onSubmit={handleSubmit} />
    </main>
  );
};

export default NuevaRecetaPage;
