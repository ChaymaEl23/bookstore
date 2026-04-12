import React, { useEffect, useState } from "react";
import { addBookApi } from "../api/booksApi";
import { getCategoriesApi } from "../api/categoriesApi"; 

function BookForm() {
    const [book, setBook] = useState({});
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    async function fetchCategories() {
        try {
            const resp = await getCategoriesApi();
            // On stocke les données récupérées
            setCategories(resp.data || resp); 
        } catch (error) {
            console.error("Erreur lors de la récupération des catégories:", error);
        }
    }

    async function handleForm(e) {
        e.preventDefault(); 
        try {
            // L'objet 'book' contient maintenant le titre, l'auteur, le prix ET la catégorie
            await addBookApi(book);
            alert("Livre enregistré avec succès !");
        } catch (error) {
            console.error("Erreur lors de l'ajout du livre:", error);
        }
    }

    return (
        <form onSubmit={handleForm}> 
            <label htmlFor="title">Titre :</label>
            <input type="text" id="title" onChange={e => setBook({...book, title: e.target.value})} />
            <br />

            <label htmlFor="author">Auteur :</label>
            <input type="text" id="author" onChange={e => setBook({...book, author: e.target.value})} />
            <br />

            <label htmlFor="price">Prix :</label>
            <input type="number" id="price" onChange={e => setBook({...book, price: e.target.value})} />
            <br />

            <label htmlFor="category">Catégorie :</label>
            {/* CORRECTION : On enregistre directement l'ID dans l'objet book */}
            <select id="category" onChange={e => setBook({...book, category: e.target.value})}>
                <option value="">--Sélectionnez une catégorie--</option>
                {categories.map(c => (
                    <option key={c._id || c.id} value={c._id || c.id}>
                        {c.name}
                    </option>
                ))}
            </select>

            <br />
            <input type="submit" value={"Enregistrer"} />
            <input type="reset" value={"Annuler"} />
        </form>
    );
}

export default BookForm;