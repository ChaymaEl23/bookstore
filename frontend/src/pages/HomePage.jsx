import React from 'react';

function HomePage() {
  return (
    <div className="homepage-wrapper">
      {/* 1. Section HERO avec ton dégradé CSS */}
      <section className="hero">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <h1>Bienvenue sur Book APP</h1>
          <p style={{ fontSize: '1.2rem', marginTop: '20px', opacity: 0.9 }}>
            "La lecture est un voyage dont chaque page tournée est une destination."
          </p>
          <div style={{ marginTop: '30px' }}>
            <button className="btn-register" style={{ fontSize: '1.1rem', padding: '15px 30px' }}>
              Commencer l'aventure
            </button>
          </div>
        </div>
      </section>

      {/* 2. Section des fonctionnalités (en utilisant ta grille de livres) */}
      <div className="main-content">
        <h2 className="section-title" style={{ textAlign: 'center', display: 'block' }}>
          Explorez nos services
        </h2>
        
        <div className="books-grid">
          {/* Carte Découvrir */}
          <div className="card">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔍</div>
            <h3>Découvrez</h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Explorez notre collection variée et trouvez votre prochain coup de cœur littéraire.
            </p>
          </div>

          {/* Carte Favoris */}
          <div className="card">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>❤️</div>
            <h3>Favoris</h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Gardez une trace des livres qui vous ont marqué en créant votre liste personnelle.
            </p>
          </div>

          {/* Carte Partagez */}
          <div className="card">
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📝</div>
            <h3>Partagez</h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Participez à la vie du club en donnant votre avis et vos recommandations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;