/* configurar dotenv */
import dotenv from "dotenv";
dotenv.config();
/* importamos express */
import express from "express";
/* import cors */
import cors from "cors";
//para las cokies
import cookieParser from "cookie-parser";

/* importamos las rutas */
import authRoutes from "./routes/auth.routes";
import branchRoutes from "./routes/branch.routes";
import employeeRoutes from "./routes/employee.routes";

/* inicializamos la variable */
const app = express();
app.use(express.json());

//para las cookies
app.use(cookieParser());

/* configuracion de CORS */
app.use(
  cors({
    origin: "http://localhost:5173", // MUCHO más seguro que '*'
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // Si manejas cookies o sesiones
  })
);

/* pre param url */
const prefix = "/api";

/* usar las rutas */
app.use(prefix, authRoutes);
app.use(prefix, branchRoutes);
app.use(prefix, employeeRoutes);

/* definimos el puerto donde corre el servidor */
const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`server corriendo en el puerto: ${port}`);
});
