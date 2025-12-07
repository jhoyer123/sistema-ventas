import { Request, Response } from "express";
import * as EmployeeService from "../services/employee.service";

/* controlador para crear un empleado */
export const createEmplyee = async (req: Request, res: Response) => {
  try {
    const newEmployee = await EmployeeService.createEmployee(req.body);

    res
      .status(201)
      .json({ newEmployee, message: "Empleado creado exitosamente" });
  } catch (error: any) {
    console.error(error);
    const message =
      error instanceof Error ? error.message : "Error desconocido";

    res.status(400).json({ message });
  }
};
//devuelve los datos
export const getAll = async (req: Request, res: Response) => {
  try {
    // Extraemos query params. Recordar: req.query devuelve strings.
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || "";
    const sortBy = (req.query.sortField as string) || "createdAt";
    const sortOrder =
      (req.query.sortOrder as string) === "asc" ? "asc" : "desc";

    const result = await EmployeeService.getEmployees({
      page,
      limit,
      search,
      sortBy,
      sortOrder,
    });

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener empleados" });
  }
};
