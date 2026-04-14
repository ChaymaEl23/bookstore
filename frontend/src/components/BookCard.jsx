import { Link } from "react-router-dom";
import { deleteBookApi } from "../api/booksApi";
import { Edit, Eye, Trash2, DollarSign, User, BookOpen } from 'lucide-react';

function Bookcard({ book, onDelete }) {
  async function handleDelete() {
    if (window.confirm("Voulez-vous vraiment supprimer ce livre ?")) {
      try {
        await deleteBookApi(book._id);
        if (onDelete) onDelete(book._id);
      } catch (error) {
        console.error("Erreur lors de la suppression :", error);
        alert("Erreur lors de la suppression.");
      }
    }
  }

  return (
    <div className="card group">
      <div className="relative h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center overflow-hidden">
        <BookOpen className="w-20 h-20 text-white/30 group-hover:scale-110 transition-transform duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="absolute top-2 right-2">
          <span className="bg-slate-900/90 backdrop-blur-sm text-slate-200 text-xs font-semibold px-2 py-1 rounded-lg border border-slate-700">
            {book.category?.name || "Non catégorisé"}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{book.title}</h3>
        <div className="flex items-center text-slate-400 text-sm mb-2">
          <User className="w-4 h-4 mr-1" />
          <span>{book.author}</span>
        </div>
        <div className="flex items-center text-purple-300 font-bold text-lg mb-4">
          <DollarSign className="w-4 h-4" />
          <span>{book.price} DH</span>
        </div>
        
        <div className="flex space-x-2">
          <Link to={`/books/edit/${book._id}`} 
            className="flex-1 flex items-center justify-center space-x-1 bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/25">
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </Link>
          <Link to={`/books/${book._id}`} 
            className="flex-1 flex items-center justify-center space-x-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-purple-500/25">
            <Eye className="w-4 h-4" />
            <span>View</span>
          </Link>
          <button onClick={handleDelete} 
            className="flex-1 flex items-center justify-center space-x-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-red-500/25">
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Bookcard;