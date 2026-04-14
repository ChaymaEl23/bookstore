import { getCategories, addCategory, deleteCategory } from '../controllers/categories_controller.js';
import express from 'express';


const router = express.Router();

router.get("/",getCategories);
router.post("/",addCategory);
router.delete("/:id", deleteCategory);

export default router;