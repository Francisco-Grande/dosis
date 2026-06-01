import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/index.js";
import routes from "./routes/index.js";

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "*";

app.use(cors({
  origin: corsOrigin === "*" ? "*" : corsOrigin.split(",").map((origin) => origin.trim()),
}));
app.use(express.json());

app.use("/api", routes);

app.use((req, res) => {
  res.status(404).json({
    msg: "Ruta no encontrada",
    path: req.originalUrl,
  });
});

const PORT = process.env.PORT || 4000;

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
};

start();
