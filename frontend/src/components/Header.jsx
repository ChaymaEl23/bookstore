import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { loginApi, guestApi } from "../api/authApi";
import { clearSession, getUser, isAuthenticated, saveSession } from "../auth/jwtAuth";
import { BookOpen, Home, BookMarked, Info, LogIn, UserPlus, LogOut } from 'lucide-react';

function Header() {
    const [auth, setAuth] = useState({
        isAuth: isAuthenticated(),
        user: getUser(),
    });

    useEffect(() => {
        const onAuthChange = () => {
            setAuth({ isAuth: isAuthenticated(), user: getUser() });
        };
        window.addEventListener("auth-changed", onAuthChange);
        return () => window.removeEventListener("auth-changed", onAuthChange);
    }, []);

    async function handleLogin() {
        const username = window.prompt("Username (admin/client)");
        const password = window.prompt("Password");
        if (!username || !password) return;
        try {
            const data = await loginApi(username, password);
            saveSession(data.token, data.user);
        } catch {
            alert("Login échoué. Utilise admin/admin123 ou client/client123.");
        }
    }

    async function handleGuest() {
        try {
            const data = await guestApi();
            saveSession(data.token, data.user);
        } catch {
            alert("Impossible de créer une session invité.");
        }
    }
    
    return (
        <header className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl sticky top-0 z-50 border-b border-purple-500/20">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    {/* Logo */}
                    <div className="flex items-center space-x-2">
                        <BookOpen className="w-8 h-8 text-purple-400" />
                        <span className="text-xl font-bold text-white bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">BookStore</span>
                    </div>

                    {/* Navigation */}
                    <nav className="flex items-center space-x-1 md:space-x-4">
                        <NavLink to="/" className={({ isActive }) => 
                            `flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${isActive ? 'bg-purple-600/20 text-purple-300 shadow-lg border border-purple-500/30' : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'}`}>
                            <Home className="w-4 h-4" />
                            <span>Accueil</span>
                        </NavLink>
                        <NavLink to="/books" className={({ isActive }) => 
                            `flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${isActive ? 'bg-purple-600/20 text-purple-300 shadow-lg border border-purple-500/30' : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'}`}>
                            <BookMarked className="w-4 h-4" />
                            <span>Livres</span>
                        </NavLink>
                        <NavLink to="/categories" className={({ isActive }) => 
                            `flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${isActive ? 'bg-purple-600/20 text-purple-300 shadow-lg border border-purple-500/30' : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'}`}>
                            <BookOpen className="w-4 h-4" />
                            <span>Catégories</span>
                        </NavLink>
                        <NavLink to="/about" className={({ isActive }) => 
                            `flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${isActive ? 'bg-purple-600/20 text-purple-300 shadow-lg border border-purple-500/30' : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'}`}>
                            <Info className="w-4 h-4" />
                            <span>À propos</span>
                        </NavLink>
                    </nav>

                    {/* Auth Buttons */}
                    <div className="flex items-center space-x-2">
                        {!auth.isAuth ? (
                            <>
                                <button onClick={handleLogin}
                                    className="flex items-center space-x-1 bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg transition-all duration-200 border border-slate-600 hover:border-purple-500/50 backdrop-blur-sm">
                                    <LogIn className="w-4 h-4" />
                                    <span>Login</span>
                                </button>
                                <button onClick={handleGuest}
                                    className="flex items-center space-x-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-purple-500/25 transform hover:scale-105">
                                    <UserPlus className="w-4 h-4" />
                                    <span>Guest</span>
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <span className="text-slate-300 text-sm bg-slate-800/50 px-3 py-1 rounded-full border border-slate-600">
                                    👋 {auth.user?.username || 'User'}
                                </span>
                                <button onClick={() => {
                                    clearSession();
                                }} 
                                    className="flex items-center space-x-1 bg-red-600/80 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-200 border border-red-500/50 shadow-lg hover:shadow-red-500/25">
                                    <LogOut className="w-4 h-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;