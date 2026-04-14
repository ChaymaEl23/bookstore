import { Link, useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";
import { getBookByIdApi, updateBookApi } from "../api/booksApi";
import { ArrowLeft, Save, PencilLine } from "lucide-react";

function BookEditPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState({ title: "", author: "", price: "", category: "" });

    useEffect(() => {
        let mounted = true;
        getBookByIdApi(id).then((data) => {
            if (mounted && data) setBook(data);
        });
        return () => { mounted = false; };
    }, [id]);

    async function handleUpdate(e) {
        e.preventDefault();
        try {
            await updateBookApi(id, book);
            alert("Livre modifié avec succès !");
            navigate('/books');
        } catch (error) {
            console.error("Erreur lors de la modification:", error);
        }
    }

    return (
        <div className="min-h-screen py-8">
            <div className="container mx-auto px-6">
                <div className="max-w-2xl mx-auto card p-6">
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                        <PencilLine className="w-7 h-7 text-amber-400" />
                        Modification du livre
                    </h1>
                    <p className="text-slate-400 mb-6">Mettez a jour les informations puis sauvegardez.</p>

                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm text-slate-300 mb-2">Titre</label>
                            <input
                                className="input-field"
                                type="text"
                                value={book.title}
                                onChange={e => setBook({ ...book, title: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-300 mb-2">Auteur</label>
                            <input
                                className="input-field"
                                type="text"
                                value={book.author}
                                onChange={e => setBook({ ...book, author: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-300 mb-2">Prix</label>
                            <input
                                className="input-field"
                                type="number"
                                value={book.price}
                                onChange={e => setBook({ ...book, price: e.target.value })}
                                required
                            />
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <button type="submit" className="btn-primary flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                Enregistrer
                            </button>
                            <Link to={`/books/${id}`} className="btn-secondary flex items-center gap-2">
                                <ArrowLeft className="w-4 h-4" />
                                Annuler
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default BookEditPage;