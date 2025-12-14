import React, { useState } from 'react';
import { UserPreferences } from '../types';
import Button from './Button';

interface QuestionnaireProps {
  onSubmit: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

const GENRES = ["Ciencia Ficción", "Drama", "Comedia", "Thriller", "Terror", "Romance", "Acción", "Documental", "Fantasía", "Misterio"];
const MOODS = ["Sentirse bien", "Oscuro y crudo", "Alucinante", "Relajante", "Adrenalina pura", "Emotivo", "Para reflexionar"];
const ERAS = ["Moderna (2010s-Actualidad)", "2000s", "90s", "80s", "Edad de Oro (pre-80s)", "Cualquiera"];

const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit, isLoading }) => {
  const [step, setStep] = useState(1);
  const [prefs, setPrefs] = useState<UserPreferences>({
    genres: [],
    mood: '',
    era: '',
    specifics: ''
  });

  const toggleGenre = (g: string) => {
    setPrefs(prev => ({
      ...prev,
      genres: prev.genres.includes(g) 
        ? prev.genres.filter(x => x !== g)
        : [...prev.genres, g]
    }));
  };

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);
  const handleSubmit = () => onSubmit(prefs);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-cine-800/50 rounded-2xl backdrop-blur-sm border border-cine-700 shadow-xl">
      <div className="mb-8">
        <div className="flex justify-between text-xs text-cine-accent font-bold uppercase tracking-wider mb-2">
          <span>Paso {step} de 4</span>
          <span>Perfil de Preferencias</span>
        </div>
        <div className="h-1 w-full bg-cine-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-cine-accent transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="min-h-[300px]">
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">¿Qué géneros te interesan?</h2>
            <p className="text-cine-300 mb-6">Selecciona tantos como quieras.</p>
            <div className="flex flex-wrap gap-3">
              {GENRES.map(g => (
                <button
                  key={g}
                  onClick={() => toggleGenre(g)}
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    prefs.genres.includes(g)
                      ? "bg-cine-accent text-cine-900 border-cine-accent font-semibold"
                      : "bg-transparent text-cine-300 border-cine-600 hover:border-cine-400"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">¿Cuál es el ambiente para hoy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MOODS.map(m => (
                <button
                  key={m}
                  onClick={() => setPrefs(p => ({ ...p, mood: m }))}
                  className={`px-4 py-4 rounded-lg border text-left transition-all ${
                    prefs.mood === m
                      ? "bg-cine-accent text-cine-900 border-cine-accent font-semibold"
                      : "bg-transparent text-cine-300 border-cine-600 hover:border-cine-400"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">Elige una época</h2>
            <div className="space-y-3">
              {ERAS.map(e => (
                <button
                  key={e}
                  onClick={() => setPrefs(p => ({ ...p, era: e }))}
                  className={`w-full px-4 py-3 rounded-lg border text-left transition-all ${
                    prefs.era === e
                      ? "bg-cine-accent text-cine-900 border-cine-accent font-semibold"
                      : "bg-transparent text-cine-300 border-cine-600 hover:border-cine-400"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">¿Algo específico?</h2>
            <p className="text-cine-300 mb-4">Ejemplo: "Quiero una película con un final inesperado" o "Algo con Leonardo DiCaprio"</p>
            <textarea
              value={prefs.specifics}
              onChange={(e) => setPrefs(p => ({ ...p, specifics: e.target.value }))}
              placeholder="Cuéntanos qué estás buscando..."
              className="w-full h-32 bg-cine-900 border border-cine-600 rounded-lg p-4 text-white focus:outline-none focus:border-cine-accent"
            />
          </div>
        )}
      </div>

      <div className="flex justify-between mt-8 pt-4 border-t border-cine-700">
        <Button 
          variant="outline" 
          onClick={handleBack} 
          disabled={step === 1}
          className={step === 1 ? 'opacity-0' : 'opacity-100'}
        >
          Atrás
        </Button>
        
        {step < 4 ? (
          <Button 
            onClick={handleNext}
            disabled={(step === 1 && prefs.genres.length === 0) || (step === 2 && !prefs.mood) || (step === 3 && !prefs.era)}
          >
            Siguiente
          </Button>
        ) : (
          <Button 
            onClick={handleSubmit} 
            isLoading={isLoading}
          >
            Ver Películas
          </Button>
        )}
      </div>
    </div>
  );
};

export default Questionnaire;