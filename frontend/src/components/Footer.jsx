function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-700 mt-16">
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">
                    <p className="text-slate-400">© {new Date().getFullYear()} BookStore — Tous droits réservés</p>
                    <p className="text-slate-500 text-sm mt-2">Construit avec ❤️ pour les passionnés de lecture</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;