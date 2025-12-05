import { Router } from "express";
/* importamos el controller de auth*/
import * as AuthController from "../controllers/auth.controller";
/* importando el middleware */
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

//Definimos las rutas  publicas
//router.post("/authRegister", AuthController.register);
router.post("/login", AuthController.login);

//definimos rutas protegidas
router.get("/me", authenticate, AuthController.getMe);
router.post("/logout", authenticate, AuthController.logout);

export default router;
