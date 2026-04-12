import React, { useState, useEffect } from 'react';
import { getCategoriesApi, addCategoryApi } from '../api/categoriesApi';

function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState(""); // État pour le texte saisi

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await getCategoriesApi();
      setCategories(response.data);
    } catch (error) {
      console.error("Erreur chargement:", error);
    }
  };

  const handleSave = async () => {
    if (!newCategoryName) return; // On n'envoie pas de texte vide
    
    try {
      // On envoie un objet avec le nom saisi
      await addCategoryApi({ name: newCategoryName }); 
      setNewCategoryName(""); // On vide le champ après succès
      loadCategories(); // On rafraîchit la liste pour voir la nouvelle catégorie
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
    }
  };

  return (
    <div className="main-content">
      <div className="categories-container">
        <h2 className="form-title">Gestion des Catégories</h2>
        
        <div className="category-form-card">
          <input 
            type="text" 
            placeholder="Nom de la nouvelle catégorie..." 
            className="category-input"
            value={newCategoryName} // Lier l'input à l'état
            onChange={(e) => setNewCategoryName(e.target.value)} // Mettre à jour l'état
          />
          <button className="btn-submit" onClick={handleSave}>Enregistrer</button>
        </div>

        <h3 className="section-title">Catégories Existantes</h3>
        <ul className="categories-list">
          {categories.map((cat, index) => (
            <li key={cat._id || index} className="category-item">
              {cat.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CategoryPage;