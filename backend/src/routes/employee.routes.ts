import { Router } from "express";
import * as EmployeeController from "../controllers/employee.controller";

const router = Router();

router.post("/employee", EmployeeController.createEmplyee);

export default router;
