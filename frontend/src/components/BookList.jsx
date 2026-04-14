import { useState, useEffect } from "react";
import { getBooksApi, deleteBookApi } from "../api/booksApi";
import Bookcard from "./BookCard";
import { Loader, RefreshCcw } from 'lucide-react';

function Booklist({ refreshKey = 0 }) {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchBooks(); }, [refreshKey]);

    async function fetchBooks() {
        setLoading(true);
        try {
            const data = await getBooksApi();
            setBooks(data.data || data);
        } catch (error) {
            console.error("Erreur chargement:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        if (window.confirm("Voulez-vous supprimer ce livre ?")) {
            try {
                await deleteBookApi(id);
                setBooks(prev => prev.filter(b => (b._id || b.id) !== id));
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
                alert("Erreur lors de la suppression.");
            }
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <Loader className="w-8 h-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (books.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">Aucun livre disponible pour le moment.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <button onClick={fetchBooks} className="btn-secondary flex items-center gap-2">
                    <RefreshCcw className="w-4 h-4" />
                    <span>Rafraîchir</span>
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {books.map(b => (
                    <Bookcard key={b._id || b.id} book={b} onDelete={handleDelete} />
                ))}
            </div>
        </div>
    );
}

export default Booklist;