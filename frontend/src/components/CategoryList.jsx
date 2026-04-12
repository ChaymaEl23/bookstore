import { useEffect, useState } from "react";
// Importez le nom exact avec "Api" à la fin
import { getCategoriesApi } from "../api/CategoriesApi"; 

function CategoryList() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    async function fetchCategories() {
        try {
            // Appelez la fonction avec le nom exact
            const resp = await getCategoriesApi(); 
            setCategories(resp.data);
        } catch (error) {
            console.error("Erreur lors du chargement", error);
        }
    }

    return (
        <div>
            {categories.map(c => (
                <div key={c._id || c.id}>{c.name}</div>
            ))}
        </div>
    );
}

export default CategoryList;