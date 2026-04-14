import { useState, useEffect, useCallback } from 'react';
import { getCategoriesApi, addCategoryApi, deleteCategoryApi } from '../api/categoriesApi';
import { RefreshCcw, Trash2, FolderPlus } from "lucide-react";

function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState("");

  const loadCategories = useCallback(async () => {
    try {
      const response = await getCategoriesApi();
      setCategories(response.data || response);
    } catch (error) {
      console.error("Erreur chargement:", error);
    }
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { loadCategories(); }, [loadCategories]);

  const handleSave = async () => {
    if (!newName.trim()) return;
    try {
      await addCategoryApi({ name: newName });
      setNewName("");
      loadCategories();
    } catch (error) {
      console.error("Erreur enregistrement:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette catégorie ?")) return;
    try {
      await deleteCategoryApi(id);
      loadCategories();
    } catch (error) {
      console.error("Erreur suppression:", error);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-6">
        <div className="card p-6 mb-8">
          <h2 className="text-3xl font-bold text-slate-100 mb-6 flex items-center gap-2">
            <FolderPlus className="w-7 h-7 text-purple-400" />
            Gestion des Catégories
          </h2>
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Nom de la nouvelle catégorie..."
              className="input-field"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <button className="btn-primary" onClick={handleSave}>Ajouter</button>
            <button className="btn-secondary flex items-center gap-2" onClick={loadCategories}>
              <RefreshCcw className="w-4 h-4" />
              Rafraîchir
            </button>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-slate-100 mb-4">
            Catégories existantes ({categories.length})
          </h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <li key={cat._id || cat.id} className="flex items-center justify-between bg-slate-700/40 border border-slate-600 rounded-lg px-4 py-3">
                <span className="font-medium text-slate-100">{cat.name}</span>
                <button className="btn-danger py-1 px-2" onClick={() => handleDelete(cat._id || cat.id)}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CategoryPage;