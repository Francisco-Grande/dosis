import { useState } from "react";

const RecetaForm = ({ initialData, onSubmit }) => {
  const [form, setForm] = useState({
    paciente: initialData?.paciente || "",
    diagnostico: initialData?.diagnostico || "",
    medicamento: initialData?.medicamento || "",
    dosis: initialData?.dosis || "",
    frecuencia: initialData?.frecuencia || "",
    duracion: initialData?.duracion || "",
    activa: initialData?.activa ?? true,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form-card prescription-form" onSubmit={handleSubmit}>
      <label>
        <span>Paciente</span>
        <input name="paciente" placeholder="Nombre del paciente" value={form.paciente} onChange={handleChange} required />
      </label>
      <label>
        <span>Diagnóstico</span>
        <input name="diagnostico" placeholder="Diagnóstico" value={form.diagnostico} onChange={handleChange} required />
      </label>
      <label>
        <span>Medicamento</span>
        <input name="medicamento" placeholder="Medicamento" value={form.medicamento} onChange={handleChange} required />
      </label>
      <label>
        <span>Dosis</span>
        <input name="dosis" placeholder="Dosis" value={form.dosis} onChange={handleChange} required />
      </label>
      <label>
        <span>Frecuencia</span>
        <input name="frecuencia" placeholder="Ej: cada 8h" value={form.frecuencia} onChange={handleChange} />
      </label>
      <label>
        <span>Duración</span>
        <input name="duracion" placeholder="Ej: 7 días" value={form.duracion} onChange={handleChange} />
      </label>
      <button className="form-submit" type="submit">Guardar receta</button>
    </form>
  );
};

export default RecetaForm;
