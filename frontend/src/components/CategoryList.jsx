import { useEffect, useState, useCallback } from "react";
import { getCategoriesApi } from "../api/categoriesApi";  // ← BUG CORRIGÉ (minuscule)

function CategoryList() {
    const [categories, setCategories] = useState([]);

    const fetchCategories = useCallback(async () => {
        try {
            const resp = await getCategoriesApi();
            setCategories(resp.data || resp);
        } catch (error) {
            console.error("Erreur lors du chargement:", error);
        }
    }, []);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => { fetchCategories(); }, [fetchCategories]);

    return (
        <ul className="categories-list">
            {categories.map(c => (
                <li key={c._id || c.id} className="category-item">📁 {c.name}</li>
            ))}
        </ul>
    );
}

export default CategoryList;