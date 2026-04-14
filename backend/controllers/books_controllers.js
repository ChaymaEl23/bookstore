import Book from "../models/Book.js";

export async function getAllBooks(req, res) {
    try {
        const books = await Book.find().populate("category");
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération", error: error.message });
    }
}

export async function getBookById(req, res) {
    try {
        const id = req.params.id;
        const book = await Book.findById(id).populate("category");
        if (!book) {
            return res.status(404).json({ message: "Livre non trouvé" });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération", error: error.message });
    }
}

export async function deleteBook(req, res) {
    try {
        const id = req.params.id;
        const book = await Book.findByIdAndDelete(id);
        
        if (!book) {
            return res.status(404).json({ message: "Livre non trouvé" });
        }
        
        res.json({ message: "Livre bien supprimé" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression", error: error.message });
    }
}

export async function updateBook(req, res) {
    try {
        const id = req.params.id;
        const updates = req.body;
        const book = await Book.findByIdAndUpdate(id, updates, { new: true });
        
        if (!book) {
            return res.status(404).json({ message: "Livre non trouvé" });
        }
        
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour", error: error.message });
    }
}
export async function addBook(req, res) {
    try {
        const bookData = { ...req.body };
        if (bookData.category === "" || bookData.category == null) {
            delete bookData.category;
        }

        const bookNew = await Book.create(bookData);
        res.status(201).json(bookNew);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'ajout", error: error.message });
    }
}