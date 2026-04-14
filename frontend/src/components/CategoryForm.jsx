import { addCategoryApi } from "../api/categoriesApi";
import { useState } from "react";

function CategoryForm() {
    const [name, setName] = useState("");

    async function handleForm(e) {
        e.preventDefault();  // ← BUG CORRIGÉ
        if (!name.trim()) return;
        try {
            await addCategoryApi({ name });
            alert("Catégorie ajoutée !");
            setName("");
        } catch (error) {
            console.error("Erreur:", error);
        }
    }

    return (
        <form onSubmit={handleForm} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <input
                type="text"
                className="category-input"
                placeholder="Nom de la catégorie..."
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <button type="submit" className="btn-save-cat">Ajouter</button>
        </form>
    );
}

export default CategoryForm;