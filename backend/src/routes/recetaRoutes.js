import { Router } from "express";
import {
  obtenerRecetas,
  obtenerReceta,
  crearReceta,
  actualizarReceta,
  eliminarReceta,
} from "../controllers/index.js";
import { verificarToken } from "../middlewares/index.js";

const router = Router();

router.use(verificarToken);

router.get("/", obtenerRecetas);
router.get("/:id", obtenerReceta);
router.post("/", crearReceta);
router.put("/:id", actualizarReceta);
router.delete("/:id", eliminarReceta);

export default router;
