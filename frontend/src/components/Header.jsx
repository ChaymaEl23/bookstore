import { NavLink } from "react-router-dom";
import { keycloak } from "../auth/KeycloakProvider";

function Header() {
    const isAuth = keycloak.authenticated;

    return (
        <header className="main-header">
            {/* Groupe 1 : Le Logo (à gauche) */}
            <div className="header-logo">
                <strong>📚 Book APP</strong>
            </div>

            {/* Groupe 2 : La Navigation (au milieu) */}
            <nav className="header-nav">
                <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Accueil</NavLink>
                <NavLink to="/books" className={({ isActive }) => isActive ? "active-link" : ""}>Livres</NavLink>
                <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>À propos</NavLink>
                <NavLink to="/categories" className={({ isActive }) => isActive ? "active-link" : ""}>Catégories</NavLink>
            </nav>

            {/* Groupe 3 : Les Boutons (à droite) */}
            <div className="header-auth">
                {!isAuth ? (
                    <>
                        <button className="btn-login" onClick={() => keycloak.login()}>Login</button>
                        <button className="btn-register" onClick={() => keycloak.register()}>Register</button>
                    </>
                ) : (
                    <button className="btn-logout" onClick={() => keycloak.logout({ redirectUri: "http://localhost:5173/" })}>
                        Logout ({keycloak.tokenParsed?.preferred_username})
                    </button>
                )}
            </div>
        </header>
    );
}

export default Header;