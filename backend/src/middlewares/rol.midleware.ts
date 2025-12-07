import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";

type role =
  | "SUPERADMIN" // Dueño
  | "ADMIN" // Encargado de Sucursal
  | "SELLER" // Cajero/Vendedor
  | "INVENTORY"; // Almacenero

//midleware para verificar roles a que pasarle los roles permitidos en un array
export const verifyRole = (roles: role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const user = req.user;

      if (!user || !roles.includes(user.role)) {
        return res.status(403).json({ message: "No autorizado" });
      }

      next();
    } catch (error) {
      console.error("verifyRole error:", error);
      return res.status(500).json({ message: "Error interno" });
    }
  };
};

//ejemplo de uso
// router.post("/crear", verifyRole(["ADMIN"]), crearProducto);
