import express from 'express';
import { getAllBooks, getBookById, addBook, deleteBook, updateBook } from '../controllers/books_controllers.js';
//                                                ↑ Ajoutez updateBook ici
import { requireKeycloakAuth, requireRole } from '../Middleware/authMiddleware.js';

const router = express.Router();

// 1. On oblige l'utilisateur à être connecté pour TOUTES les routes des livres
router.use(requireKeycloakAuth);

// 2. Routes accessibles par tout utilisateur connecté (CLIENT ou ADMIN)
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", addBook);
router.put("/:id", updateBook);  // Maintenant updateBook est défini

// 3. Route protégée : Seul l'ADMIN peut supprimer un livre
router.delete("/:id", requireRole("ADMIN"), deleteBook);

export default router;