import { Router } from "express";
import DashboardController from "../../../controllers/web/dashboard.controller.js";

const router = Router();

router.get("/dashboard", DashboardController.renderDashboard);


export default router;
