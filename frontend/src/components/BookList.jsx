import { useState, useEffect } from "react";
// On ajoute deleteBookApi ici
import { getBooksApi, deleteBookApi } from "../api/booksApi"; 
import Bookcard from "./BookCard";

function Booklist() {
    const [books, setBooks] = useState([]);
    
    useEffect(() => {
        fetchBooks();
    }, []);

    async function fetchBooks() {
        const data = await getBooksApi();
        setBooks(data.data || data); // Sécurité selon le format de ton axiosClient
    }

    // AJOUT : La fonction pour gérer le clic sur supprimer
    async function handleDelete(id) {
        if (window.confirm("Voulez-vous supprimer ce livre ?")) {
            try {
                await deleteBookApi(id);
                // On retire le livre de l'état local pour qu'il disparaisse de l'écran
                setBooks(books.filter(b => (b._id || b.id) !== id));
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    }

    return (
        <>
            {/* On ajoute la prop onDelete ici */}
            {books.map(b => (
                <Bookcard key={b._id || b.id} book={b} onDelete={handleDelete}/>
            ))}
        </>
    );
}

export default Booklist;