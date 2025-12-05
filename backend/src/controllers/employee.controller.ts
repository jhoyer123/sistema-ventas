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
