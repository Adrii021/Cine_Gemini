import React, { useState } from 'react';
import { AppMode, MovieRecommendation, UserPreferences } from './types';
import Questionnaire from './components/Questionnaire';
import PosterEditor from './components/PosterEditor';
import Button from './components/Button';
import { getMovieRecommendations } from './services/gemini';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [recommendations, setRecommendations] = useState<MovieRecommendation[]>([]);
  const [isFetchingRecs, setIsFetchingRecs] = useState(false);

  const handlePreferencesSubmit = async (prefs: UserPreferences) => {
    setIsFetchingRecs(true);
    try {
      const recs = await getMovieRecommendations(prefs);
      setRecommendations(recs);
      setMode(AppMode.RECOMMENDATIONS);
    } catch (e) {
      alert("Algo salió mal buscando tus películas. ¡Inténtalo de nuevo!");
    } finally {
      setIsFetchingRecs(false);
    }
  };

  const reset = () => {
    setRecommendations([]);
    setMode(AppMode.HOME);
  };

  return (
    <div className="min-h-screen bg-cine-900 text-white font-sans selection:bg-cine-accent selection:text-cine-900 pb-20">
      {/* Navigation */}
      <nav className="border-b border-cine-700 bg-cine-900/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              {/* Botón para volver al sitio principal Clip Smithery */}
              {/* Se asume que la app compilada vive en /recomendador/dist/ por lo que subimos 2 niveles */}
              <a href="../../index.html" className="text-cine-300 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Menú Principal
              </a>
              <div className="h-6 w-px bg-cine-700 mx-2"></div>
              <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
                <div className="w-8 h-8 bg-gradient-to-tr from-cine-accent to-yellow-200 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-cine-900" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
                <span className="font-bold text-xl tracking-tight hidden sm:block">CineGenie AI</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setMode(AppMode.HOME)}
                className={`text-sm font-medium transition-colors ${mode !== AppMode.POSTER_EDITOR ? 'text-cine-accent' : 'text-cine-400 hover:text-white'}`}
              >
                Recomendaciones
              </button>
              <button 
                onClick={() => setMode(AppMode.POSTER_EDITOR)}
                className={`text-sm font-medium transition-colors ${mode === AppMode.POSTER_EDITOR ? 'text-cine-pop' : 'text-cine-400 hover:text-white'}`}
              >
                Remix de Póster
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* HOME VIEW - SPLIT into Intro or Questionnaire */}
        {mode === AppMode.HOME && (
          <div className="animate-fade-in">
             <div className="text-center mb-12">
               <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-cine-accent to-yellow-600 mb-6">
                 Descubre Tu Próxima Película
               </h1>
               <p className="text-xl text-cine-300 max-w-2xl mx-auto">
                 Parte de la suite Clip Smithery. Dinos qué te gusta y la IA generará una lista personalizada.
               </p>
             </div>
             
             <Questionnaire onSubmit={handlePreferencesSubmit} isLoading={isFetchingRecs} />
          </div>
        )}

        {/* RESULTS VIEW */}
        {mode === AppMode.RECOMMENDATIONS && (
          <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-8">
               <h2 className="text-3xl font-bold text-white">Mejores Selecciones Para Ti</h2>
               <Button onClick={reset} variant="secondary">Empezar de Nuevo</Button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((movie, idx) => (
                  <div key={idx} className="bg-cine-800 rounded-xl overflow-hidden shadow-lg border border-cine-700 hover:border-cine-500 transition-all hover:-translate-y-1">
                    <div className="h-48 bg-cine-900 relative overflow-hidden group">
                      {/* Using picsum for placeholder, in real app would use movie API */}
                      <img 
                        src={`https://picsum.photos/seed/${movie.title.replace(/\s/g, '')}/500/300`} 
                        alt={movie.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-cine-900 to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-xl font-bold text-white leading-tight">{movie.title}</h3>
                        <p className="text-cine-400 text-sm">{movie.year} • {movie.director}</p>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-cine-300 text-sm leading-relaxed mb-4">
                        {movie.reasoning}
                      </p>
                      <button className="text-cine-accent text-sm font-semibold hover:text-yellow-300 flex items-center gap-1">
                        Más Info &rarr;
                      </button>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* POSTER EDITOR VIEW */}
        {mode === AppMode.POSTER_EDITOR && (
          <div className="animate-fade-in">
            <PosterEditor />
          </div>
        )}

      </main>
      
      {/* Footer */}
      <footer className="fixed bottom-0 w-full border-t border-cine-800 bg-cine-900/90 backdrop-blur py-4 text-center text-cine-500 text-sm z-40">
        <p>© 2024 Clip Smithery AI Tools. Potenciado por Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;