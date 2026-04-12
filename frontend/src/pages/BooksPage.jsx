import { Link } from "react-router-dom";
import BookList from "../components/BookList"; 
import BookFrom from "../components/BookFrom"; // Nom exact de ton fichier

function BooksPage() {
  return ( 
    <div className="main-content">
      <div className="books-page-container">
        
        <section className="form-section">
          {/* Titre centré et gras via la classe form-title */}
          <h2 className="form-title">Remplir le formulaire</h2>
          <div className="form-wrapper" style={{ animation: 'fadeIn 0.8s ease-out' }}>
            <BookFrom /> 
          </div>
        </section>

        <hr className="separator" />

        <section className="list-section">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="section-title">Notre Collection</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '-20px' }}>
              Découvrez les derniers ouvrages ajoutés à la bibliothèque.
            </p>
          </div>
          <BookList />
        </section>

      </div>
    </div>
  );
}

export default BooksPage;