import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header'; 
import Footer from './Footer';

function MainLayout() {
    return (
        <div className="layout-container">
            {/* Le Header contiendra la barre de navigation */}
            <Header />

            {/* Ce conteneur "main-content" permet de centrer les pages (Accueil, Livres, etc.) */}
            <main className="main-content">
                <Outlet/>
            </main>
    
            <Footer />
        </div>
    )
}

export default MainLayout;