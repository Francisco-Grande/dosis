import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar, PrivateRoute } from "../components/index.js";
import {
  HomePage, LoginPage, RegisterPage, DashboardPage,
  NuevaRecetaPage, EditarRecetaPage, HistorialPage,
} from "../pages/index.js";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/recetas/nueva" element={<NuevaRecetaPage />} />
          <Route path="/recetas/editar/:id" element={<EditarRecetaPage />} />
          <Route path="/historial" element={<HistorialPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
