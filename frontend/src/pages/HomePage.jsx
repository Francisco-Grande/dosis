import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <main className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Gestión clínica segura</span>
          <h1>Sistema de Recetas Médicas</h1>
          <p>
            Plataforma para que médicos y personal autorizado administren recetas
            digitales con una experiencia clara, rápida y profesional.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/login">Iniciar sesión</Link>
            <Link className="button button-ghost" to="/register">Crear cuenta</Link>
          </div>
        </div>

        <div className="hero-panel" aria-label="Resumen del sistema">
          <div className="medical-mark">+</div>
          <div>
            <strong>Receta activa</strong>
            <span>Paciente verificado</span>
          </div>
          <div className="vital-row">
            <span>RX</span>
            <strong>Control digital</strong>
          </div>
          <div className="pulse-line" />
        </div>
      </section>

      <section className="feature-grid" aria-label="Funcionalidades">
        <article className="feature-card">
          <span className="icon-badge">01</span>
          <h2>Acceso médico</h2>
          <p>Registro e inicio de sesión para usuarios clínicos.</p>
        </article>
        <article className="feature-card">
          <span className="icon-badge">02</span>
          <h2>Recetas digitales</h2>
          <p>Creación, edición y consulta de recetas emitidas.</p>
        </article>
        <article className="feature-card">
          <span className="icon-badge">03</span>
          <h2>Historial completo</h2>
          <p>Seguimiento organizado de tratamientos y estado de cada receta.</p>
        </article>
      </section>
    </main>
  );
};

export default HomePage;
