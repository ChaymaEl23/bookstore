import Category from "../models/Category.js";

// On ajoute 'res' pour pouvoir renvoyer les catégories
export async function getCategories(req, res) {
    try {
        const categories = await Category.find();
        // C'est cette ligne qui débloque votre menu React !
        res.status(200).json(categories); 
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
    }
}

export async function addCategory(req, res) {
    try {
        const c = req.body;
        const newCategory = await Category.create(c);
        // On renvoie la catégorie créée avec un code 201 (Created)
        res.status(201).json(newCategory);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'ajout", error });
    }
}