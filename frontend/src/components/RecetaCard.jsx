import { Link } from "react-router-dom";

const RecetaCard = ({ receta, onEliminar }) => {
  return (
    <article className="receta-card">
      <div className="receta-card-header">
        <div>
          <span className="card-kicker">Paciente</span>
          <h3>{receta.paciente}</h3>
        </div>
        <span className={`status-pill ${receta.activa ? "active" : "inactive"}`}>
          {receta.activa ? "Activa" : "Inactiva"}
        </span>
      </div>
      <div className="receta-details">
        <p><strong>Diagnóstico:</strong> {receta.diagnostico}</p>
        <p><strong>Medicamento:</strong> {receta.medicamento} - {receta.dosis}</p>
        <p><strong>Frecuencia:</strong> {receta.frecuencia || "No indicada"}</p>
        <p><strong>Duración:</strong> {receta.duracion || "No indicada"}</p>
      </div>
      <div className="card-actions">
        <Link className="button button-small" to={`/recetas/editar/${receta._id}`}>Editar</Link>
        <button className="button button-danger button-small" onClick={() => onEliminar(receta._id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
};

export default RecetaCard;
