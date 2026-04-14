import React, { useEffect, useState } from "react";
import { addBookApi } from "../api/booksApi";
import { getCategoriesApi } from "../api/categoriesApi";
import { PlusCircle, XCircle } from 'lucide-react';

function BookForm({ onCreated }) {
    const [book, setBook] = useState({ title: "", author: "", price: "", category: "" });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => { fetchCategories(); }, []);

    async function fetchCategories() {
        try {
            const resp = await getCategoriesApi();
            setCategories(resp.data || resp);
        } catch (error) {
            console.error("Erreur catégories:", error);
        }
    }

    async function handleForm(e) {
        e.preventDefault();
        if (!book.title || !book.author || !book.price) {
            alert("Veuillez remplir tous les champs obligatoires !");
            return;
        }
        
        setLoading(true);
        try {
            const payload = { ...book };
            if (!payload.category) {
                delete payload.category;
            }
            await addBookApi(payload);
            alert("✅ Livre enregistré avec succès !");
            setBook({ title: "", author: "", price: "", category: "" });
            e.target.reset();
            if (onCreated) onCreated();
        } catch (error) {
            console.error("Erreur lors de l'ajout:", error);
            const message = error.response?.data?.message || error.message;
            alert(`❌ Erreur lors de l'enregistrement : ${message}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="glass-effect rounded-xl p-6 border border-slate-700/50">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <PlusCircle className="w-6 h-6 mr-2 text-purple-400" />
                Ajouter un nouveau livre
            </h2>
            
            <form onSubmit={handleForm} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Titre *</label>
                    <input 
                        type="text" 
                        className="input-field"
                        placeholder="Ex: Le Petit Prince" 
                        required
                        onChange={e => setBook({...book, title: e.target.value})} 
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Auteur *</label>
                    <input 
                        type="text" 
                        className="input-field"
                        placeholder="Ex: Antoine de Saint-Exupéry" 
                        required
                        onChange={e => setBook({...book, author: e.target.value})} 
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Prix (DH) *</label>
                    <input 
                        type="number" 
                        className="input-field"
                        placeholder="Ex: 120" 
                        required
                        onChange={e => setBook({...book, price: e.target.value})} 
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Catégorie</label>
                    <select 
                        className="input-field"
                        onChange={e => setBook({...book, category: e.target.value})}
                    >
                        <option value="">-- Sélectionnez une catégorie --</option>
                        {categories.map(c => (
                            <option key={c._id || c.id} value={c._id || c.id}>{c.name}</option>
                        ))}
                    </select>
                </div>
                
                <div className="flex space-x-3 pt-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                        <PlusCircle className="w-5 h-5" />
                        <span>{loading ? "Ajout en cours..." : "Ajouter le livre"}</span>
                    </button>
                    <button 
                        type="reset" 
                        onClick={() => setBook({ title: "", author: "", price: "", category: "" })}
                        className="flex-1 btn-secondary flex items-center justify-center space-x-1"
                    >
                        <XCircle className="w-4 h-4" />
                        <span>Annuler</span>
                    </button>
                </div>
            </form>
        </div>
    );
}

export default BookForm;