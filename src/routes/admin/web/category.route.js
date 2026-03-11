import { Router } from "express";
import CategoryControllerForWeb from "../../../controllers/web/category.controller.js";
const router = Router();

router.get("/categories", CategoryControllerForWeb.renderCategories);
router.get("/category/add", CategoryControllerForWeb.renderCreateCategoryForm);
router.post("/category/add", CategoryControllerForWeb.submitCreateCategoryForm);
router.get("/category/edit/:categoryId", CategoryControllerForWeb.renderEditCategoryForm);
router.post("/category/edit/:categoryId", CategoryControllerForWeb.submitEditCategoryForm);


export default router;