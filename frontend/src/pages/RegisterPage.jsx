import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/index.js";

const RegisterPage = () => {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    especialidad: "",
    registroMedico: "",
  });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {//evita que recargue con preventDefault
    e.preventDefault();
    setError("");

    try {
      await register(form);//llama a register del AuthContext, que a su vez hace la petición al backend
      navigate("/login", {
        state: { success: "Cuenta creada correctamente. Ahora inicia sesión." },
      });
    } catch (err) {
      setError(err.response?.data?.msg || "Error al registrarse");
    }
  };

  return (
    <main className="page auth-page">
      <section className="auth-card auth-card-wide">
        <span className="eyebrow">Alta profesional</span>
        <h1>Registrarse</h1>
        <p>Registra tu perfil para emitir y administrar recetas digitales.</p>
        {error && <p className="alert-error">{error}</p>}
        <form className="form-card form-grid embedded-form" onSubmit={handleSubmit}>
          <input name="nombre" placeholder="Nombre completo" value={form.nombre} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Contraseña (mín. 6 caracteres)" value={form.password} onChange={handleChange} required />
          <input name="especialidad" placeholder="Especialidad" value={form.especialidad} onChange={handleChange} />
          <input name="registroMedico" placeholder="Registro médico" value={form.registroMedico} onChange={handleChange} required />
          <button type="submit">Crear cuenta</button>
        </form>
      </section>
    </main>
  );
};

export default RegisterPage;
