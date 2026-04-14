import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header'; 
import Footer from './Footer';

function MainLayout() {
    return (
        <div className="layout-container min-h-screen bg-slate-900">
            {/* Le Header contiendra la barre de navigation */}
            <Header />

            {/* Ce conteneur "main-content" permet de centrer les pages (Accueil, Livres, etc.) */}
            <main className="main-content flex-1">
                <Outlet/>
            </main>

            <Footer />
        </div>
    )
}

export default MainLayout;