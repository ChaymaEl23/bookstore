import { useNavigate } from 'react-router-dom';
import { BookOpen, Heart, Share2, Sparkles } from 'lucide-react';

function HomePage() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-900/80 via-pink-900/80 to-purple-900/80 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-purple-300 animate-pulse" />
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">Bienvenue sur BookStore</h1>
          <p className="text-xl mb-8 text-slate-300 max-w-2xl mx-auto">
            "La lecture est un voyage dont chaque page tournée est une destination."
          </p>
          <button 
            onClick={() => navigate('/books')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 border border-purple-500/30"
          >
            Explorer la collection
          </button>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-white mb-4">Nos services</h2>
        <p className="text-center text-slate-400 mb-12">Tout ce dont vous avez besoin pour gérer votre bibliothèque</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
              <BookOpen className="w-10 h-10 text-purple-300" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">Découvrez</h3>
            <p className="text-slate-400">Explorez notre collection variée et trouvez votre prochain coup de cœur littéraire.</p>
          </div>
          
          <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
            <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
              <Heart className="w-10 h-10 text-red-300" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">Favoris</h3>
            <p className="text-slate-400">Gardez une trace des livres qui vous ont marqué en créant votre liste personnelle.</p>
          </div>
          
          <div className="text-center p-6 glass-effect rounded-xl hover:bg-slate-800/60 transition-all duration-300">
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
              <Share2 className="w-10 h-10 text-green-300" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">Partagez</h3>
            <p className="text-slate-400">Participez à la vie du club en donnant votre avis et vos recommandations.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;