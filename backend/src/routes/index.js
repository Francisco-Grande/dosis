import { Router } from "express";
import authRoutes from "./authRoutes.js";
import recetaRoutes from "./recetaRoutes.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    ok: true,
    name: "API Recetas Médicas",
    endpoints: {
      auth: "/api/auth",
      recetas: "/api/recetas",
    },
  });
});

router.use("/auth", authRoutes);
router.use("/recetas", recetaRoutes);

export default router;
