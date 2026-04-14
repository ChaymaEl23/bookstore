import BookList from "../components/BookList";
import BookForm from "../components/BookFrom";
import { useState } from "react";

function BooksPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-100 mb-4">Notre Collection</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Découvrez les derniers ouvrages de notre bibliothèque et ajoutez vos propres découvertes
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Add Book Form */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center">
                <span className="bg-gradient-to-r from-amber-500 to-orange-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">+</span>
                </span>
                Ajouter un livre
              </h2>
              <BookForm onCreated={() => setRefreshKey((prev) => prev + 1)} />
            </div>
          </div>

          {/* Book List */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center">
                <span className="bg-gradient-to-r from-amber-500 to-orange-600 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">📚</span>
                </span>
                Collection complète
              </h2>
              <BookList refreshKey={refreshKey} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BooksPage;