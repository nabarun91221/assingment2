import { Router } from "express";
import CategoryController from "../../../controllers/api/category.controller.js";
const router = Router();

router.post("/category", CategoryController.createCategory);
export default router;