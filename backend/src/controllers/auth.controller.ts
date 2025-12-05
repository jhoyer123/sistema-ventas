/* importamos el service */
import { Request, Response } from "express";
import * as AuthService from "../services/auth.service";
import { createUserEmployee } from "../services/userEmployee.service";

export const register = async (req: Request, res: Response) => {
  // creamos el user usando el service
  try {
    const newUser = await createUserEmployee(req.body);
    // Best Practice:
    // 201 significa "Creaado con exito"
    // 200 es solo "OK"
    res
      .status(201)
      .json({ message: "usuario creado exitosamente", user: newUser });
  } catch (error: any) {
    //mostaamos error en consola
    console.error(error);
    //mensaje limpio para el cliente
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    res.status(400).json({ message });
  }
};

/* controlador para el registro */
/* export const register = async (req: Request, res: Response) => {
  // creamos el user usando el service 
  try {
    const newUser = await AuthService.register(req.body);
    // Best Practice:
    // 201 significa "Creaado con exito"
    // 200 es solo "OK"
    res
      .status(201)
      .json({ message: "usuario creado exitosamente", user: newUser });
  } catch (error: any) {
    //mostaamos error en consola
    console.error(error);
    //mensaje limpio para el cliente
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    res.status(400).json({ message });
  }
}; */

/* controlador del login */
export const login = async (req: Request, res: Response) => {
  try {
    const { user, token } = await AuthService.login(req.body);
    //guardamos token en una cookie
    res.cookie("token", token, {
      httpOnly: true, // no accesible desde JS
      secure: true, // solo HTTPS (en prod)
      sameSite: "strict", // anti CSRF
      maxAge: 8 * 60 * 60 * 1000, // 8 horas
    });
    // retornamos exito
    res.status(200).json({ message: "Inicio de Sesión exitoso", user });
  } catch (error: any) {
    console.error(error);
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    //401 significa (No autorizado)
    res.status(401).json({ message });
  }
};

/* logout ( cerrar sesion) */
export const logout = (req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // true solo en prod con HTTPS
    sameSite: "lax",
  });

  res.status(200).json({ message: "Sesión cerrada correctamente" });
};

/* controlador de yo (me) - osea el perfil */
import { AuthRequest } from "../middlewares/auth.middleware";

export const getMe = async (req: Request, res: Response) => {
  const user = (req as AuthRequest).user;

  res.status(200).json({ message: "Perfil de usuario autenticado", user });
};
