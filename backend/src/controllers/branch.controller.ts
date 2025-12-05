import { Request, Response } from "express";
import * as BranchService from "../services/branch.service";

/* controlador para la sucursal */
export const creaateBranch = async (req: Request, res: Response) => {
  try {
    const newBranch = await BranchService.createBranch(req.body);

    res
      .status(201)
      .json({ newBranch, message: "Sucursal creada exitosamente" });
  } catch (error: any) {
    console.error(error);
    const message =
      error instanceof Error ? error.message : "Error desconocido";

    res.status(400).json({ message });
  }
};
