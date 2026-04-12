import { Link } from "react-router-dom";
// 1. NE PAS OUBLIER L'IMPORT (Vérifie le chemin de ton fichier api)
import { deleteBookApi } from "../api/booksApi"; 

// On ajoute 'onDeleteSuccess' pour dire au parent de se rafraîchir
function Bookcard({ book, onDeleteSuccess }) {
  
  async function deleteBook(id) {
    if (window.confirm("Voulez-vous vraiment supprimer ce livre ?")) {
      try {
        console.log("Suppression du livre avec l'ID :", id);
        await deleteBookApi(id);
        
        // 2. On prévient le parent (Booklist) que le livre est supprimé
        if (onDeleteSuccess) {
          onDeleteSuccess(id);
        }
        
        alert("Livre supprimé avec succès !");
      } catch (error) {
        console.error("Erreur lors de la suppression :", error);
        alert("Erreur lors de la suppression.");
      }
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
      <h3> Titre : {book.title} </h3>
      <p> <strong>Auteur :</strong> {book.author} </p>
      <p> <strong>Prix :</strong> {book.price} DH </p>
      {/* On utilise ?.name car category est souvent un objet avec MongoDB */}
      <p> <strong>Catégorie :</strong> {book.category?.name || book.category} </p>

      <Link to={`/books/edit/${book._id}`}>Modifier</Link>
      {" | "}
      <Link to={`/books/detail/${book._id}`}>Détails</Link>
      <br /><br />
      
      {/* Ton bouton est maintenant parfaitement configuré */}
      <button 
        onClick={() => deleteBook(book._id)}
        style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
      >
        Supprimer
      </button>
    </div>
  );
}

export default Bookcard;