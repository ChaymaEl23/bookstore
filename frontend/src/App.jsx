import { useEffect, useState } from "react";
import "./App.css";
import { Routes, Route } from 'react-router-dom';

// Importation des composants de mise en page
import MainLayout from "./components/Main.Layout"; 

// Importation des pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BooksPage from "./pages/BooksPage"; 
import BookDetailPage from "./pages/BookDetailPage";
import BookEditPage from "./pages/BookEditPage";
import CategoryPage from './pages/CategoryPage';

function App() {
  return (
    /* MainLayout contient ta barre de navigation (Header) et ton Footer.
       Le composant <Outlet /> à l'intérieur de MainLayout affichera 
       automatiquement le contenu de la route sélectionnée.
    */
    <Routes>
      <Route element={<MainLayout />}>
        {/* Route par défaut (Accueil) */}
        <Route path='/' element={<HomePage />} />
        
        {/* Page À propos */}
        <Route path='/about' element={<AboutPage />} />
        
        {/* Gestion des livres */}
        <Route path='/books' element={<BooksPage />} />
        <Route path='/books/:id' element={<BookDetailPage />} />
        <Route path='/books/edit/:id' element={<BookEditPage />} />

        {/* Page des catégories */}
        <Route path='/categories' element={<CategoryPage />} />
      </Route>
    </Routes>
  );
}

export default App;