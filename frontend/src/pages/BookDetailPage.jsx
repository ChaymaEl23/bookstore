import { Link, useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { getBookByIdApi } from "../api/booksApi";
import { ArrowLeft, BookOpen, User, Tag, DollarSign, Pencil } from "lucide-react";

function BookDetailPage() {
    const { id } = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        let mounted = true;
        getBookByIdApi(id).then((data) => {
            if (mounted) setBook(data);
        });
        return () => { mounted = false; };
    }, [id]);

    if (!book) {
        return (
            <div className="min-h-screen py-8">
                <div className="container mx-auto px-6">
                    <div className="card p-8 text-center text-slate-300">Chargement du livre...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto card overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-700/40 to-pink-700/40 p-6 border-b border-slate-700">
                        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                            <BookOpen className="w-7 h-7 text-purple-300" />
                            Détail du livre
                        </h1>
                        <p className="text-slate-300 mt-2">Consultez toutes les informations du livre.</p>
                    </div>

                    <div className="p-6 space-y-4">
                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                            <p className="text-slate-400 text-sm mb-1">Titre</p>
                            <p className="text-2xl font-semibold text-white">{book.title}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                                <p className="text-slate-400 text-sm mb-2 flex items-center gap-2">
                                    <User className="w-4 h-4" /> Auteur
                                </p>
                                <p className="text-slate-100 font-medium">{book.author}</p>
                            </div>
                            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                                <p className="text-slate-400 text-sm mb-2 flex items-center gap-2">
                                    <DollarSign className="w-4 h-4" /> Prix
                                </p>
                                <p className="text-purple-300 font-semibold">{book.price} DH</p>
                            </div>
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                            <p className="text-slate-400 text-sm mb-2 flex items-center gap-2">
                                <Tag className="w-4 h-4" /> Catégorie
                            </p>
                            <p className="text-slate-100 font-medium">{book.category?.name || book.category || "Non catégorisé"}</p>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <Link to="/books" className="btn-secondary flex items-center gap-2">
                                <ArrowLeft className="w-4 h-4" />
                                Retour
                            </Link>
                            <Link to={`/books/edit/${book._id || id}`} className="btn-primary flex items-center gap-2">
                                <Pencil className="w-4 h-4" />
                                Modifier
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default BookDetailPage;