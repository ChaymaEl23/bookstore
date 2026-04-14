import { BookOpen, Shield, Users, Star } from 'lucide-react';

function AboutPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        À propos de BookStore
                    </h1>
                    <p className="text-slate-400 text-xl max-w-3xl mx-auto">
                        Votre bibliothèque numérique moderne avec authentification sécurisée
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
                        <BookOpen className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">Collection Rich</h3>
                        <p className="text-slate-400">Des milliers de livres à découvrir et gérer</p>
                    </div>

                    <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
                        <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">Sécurité</h3>
                        <p className="text-slate-400">Authentification avancée avec Keycloak</p>
                    </div>

                    <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
                        <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">Communauté</h3>
                        <p className="text-slate-400">Partagez vos découvertes littéraires</p>
                    </div>

                    <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
                        <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2">Qualité</h3>
                        <p className="text-slate-400">Interface moderne et expérience fluide</p>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="glass-effect rounded-xl p-8">
                        <h2 className="text-3xl font-bold text-white mb-6 text-center">Notre Mission</h2>
                        <p className="text-slate-400 text-lg leading-relaxed mb-6">
                            BookStore est bien plus qu'une simple application de gestion de bibliothèque.
                            C'est un espace dédié aux passionnés de lecture qui souhaitent organiser,
                            découvrir et partager leurs trésors littéraires.
                        </p>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Grâce à notre système d'authentification sécurisé et notre interface intuitive,
                            vous pouvez gérer votre collection personnelle, explorer de nouveaux ouvrages
                            et connecter avec une communauté de lecteurs partageant les mêmes intérêts.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutPage;