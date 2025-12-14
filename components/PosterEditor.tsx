import React, { useState, useRef } from 'react';
import { editImageWithPrompt } from '../services/gemini';
import Button from './Button';

const PosterEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedImage(null); // Reset generated image when new file selected
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return;

    setIsLoading(true);
    try {
        // Extract base64 data (remove "data:image/jpeg;base64," prefix)
        const base64Data = selectedImage.split(',')[1];
        const result = await editImageWithPrompt(base64Data, mimeType, prompt);
        setGeneratedImage(result);
    } catch (error) {
        alert("No se pudo editar la imagen. Por favor intenta con otro prompt o imagen.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cine-pop to-cine-accent mb-4">
          Remix de Póster
        </h2>
        <p className="text-cine-300 text-lg">
          Sube un póster de película (o cualquier imagen) y usa la IA para remezclarlo. <br/>
          <span className="text-sm opacity-70">Potenciado por Gemini 2.5 Flash Image</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-cine-800/50 p-6 rounded-2xl border border-cine-700 shadow-xl flex flex-col h-full">
            <h3 className="text-xl font-bold text-white mb-4">1. Subir Origen</h3>
            
            <div 
                className={`relative flex-grow min-h-[300px] border-2 border-dashed rounded-xl flex items-center justify-center cursor-pointer transition-colors overflow-hidden group
                ${selectedImage ? 'border-cine-500 bg-black' : 'border-cine-600 hover:border-cine-400 hover:bg-cine-700/30'}`}
                onClick={() => fileInputRef.current?.click()}
            >
                {selectedImage ? (
                    <img 
                        src={selectedImage} 
                        alt="Selected" 
                        className="w-full h-full object-contain"
                    />
                ) : (
                    <div className="text-center p-6">
                        <svg className="mx-auto h-12 w-12 text-cine-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-cine-300 font-medium">Haz clic para subir imagen</p>
                        <p className="text-cine-500 text-sm mt-1">Soporta JPG, PNG</p>
                    </div>
                )}
                <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileSelect} 
                    className="hidden" 
                    accept="image/*"
                />
                 {selectedImage && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <span className="text-white font-semibold">Clic para cambiar</span>
                    </div>
                )}
            </div>

            <div className="mt-6">
                 <h3 className="text-xl font-bold text-white mb-2">2. Describe los Cambios</h3>
                 <div className="flex gap-2">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="ej. Añade un filtro cyberpunk retro, Elimina el fondo..."
                        className="flex-1 bg-cine-900 border border-cine-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cine-pop"
                    />
                 </div>
                 <div className="mt-4">
                    <Button 
                        onClick={handleGenerate} 
                        variant="accent" 
                        className="w-full"
                        disabled={!selectedImage || !prompt}
                        isLoading={isLoading}
                    >
                        Remezclar Póster
                    </Button>
                 </div>
            </div>
        </div>

        {/* Output Section */}
        <div className="bg-cine-800/50 p-6 rounded-2xl border border-cine-700 shadow-xl flex flex-col h-full">
            <h3 className="text-xl font-bold text-white mb-4">3. Resultado IA</h3>
            <div className="flex-grow min-h-[300px] bg-black rounded-xl border border-cine-700 overflow-hidden flex items-center justify-center relative">
                {isLoading ? (
                    <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cine-pop mb-4"></div>
                        <p className="text-cine-400 animate-pulse">Generando obra maestra...</p>
                    </div>
                ) : generatedImage ? (
                    <img 
                        src={generatedImage} 
                        alt="Generated" 
                        className="w-full h-full object-contain"
                    />
                ) : (
                    <div className="text-cine-600 text-center px-6">
                        <p>Tu póster remezclado aparecerá aquí.</p>
                    </div>
                )}
            </div>
            {generatedImage && (
                <div className="mt-6">
                    <a 
                        href={generatedImage} 
                        download="poster-remezclado.png"
                        className="block w-full"
                    >
                        <Button variant="secondary" className="w-full">
                           Descargar Imagen
                        </Button>
                    </a>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default PosterEditor;