import { Router } from "express";
import * as BranchController from "../controllers/branch.controller";

const router = Router();

router.post("/branch", BranchController.creaateBranch);

export default router;
