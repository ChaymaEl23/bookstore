import express from 'express';
import { getAllBooks, addBook, deleteBook } from '../controllers/books_controllers.js';
// Importation des middlewares de sécurité
import { requireKeycloakAuth, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

// 1. On oblige l'utilisateur à être connecté pour TOUTES les routes des livres
router.use(requireKeycloakAuth);

// 2. Routes accessibles par tout utilisateur connecté (CLIENT ou ADMIN)
router.get("/", getAllBooks);
router.post("/", addBook);

// 3. Route protégée : Seul l'ADMIN peut supprimer un livre
router.delete("/:id", requireRole("ADMIN"), deleteBook);

export default router;