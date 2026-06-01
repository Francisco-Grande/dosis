import { Router } from "express";
import { register, login, perfil } from "../controllers/index.js";
import { verificarToken } from "../middlewares/index.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/perfil", verificarToken, perfil);

export default router;
