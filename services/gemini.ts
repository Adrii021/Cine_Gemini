import { GoogleGenAI, Type } from "@google/genai";
import { MovieRecommendation, UserPreferences } from "../types";

// Initialize the client
// CRITICAL: process.env.API_KEY is guaranteed to be available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates movie recommendations using the low-latency Gemini Flash Lite model.
 */
export const getMovieRecommendations = async (prefs: UserPreferences): Promise<MovieRecommendation[]> => {
  const prompt = `
    Recomienda 5 películas basadas en las siguientes preferencias:
    Géneros: ${prefs.genres.join(', ')}
    Estado de ánimo: ${prefs.mood}
    Época: ${prefs.era}
    Detalles específicos: ${prefs.specifics || "Ninguno"}
    
    Devuelve un array JSON puro.
    Asegúrate de que el campo 'reasoning' (razonamiento) esté en Español.
  `;

  try {
    // Mapping requirement: "gemini lite or flash lite" -> 'gemini-flash-lite-latest'
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              year: { type: Type.STRING },
              director: { type: Type.STRING },
              reasoning: { type: Type.STRING },
            },
            required: ["title", "year", "director", "reasoning"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as MovieRecommendation[];
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};

/**
 * Edits an image using the Gemini 2.5 Flash Image model (Nano Banana).
 */
export const editImageWithPrompt = async (
  base64Image: string, 
  mimeType: string, 
  prompt: string
): Promise<string> => {
  try {
    // Mapping requirement: "nano banana" or "gemini flash image" -> 'gemini-2.5-flash-image'
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          {
            text: prompt
          }
        ]
      },
      // Note: responseMimeType/responseSchema not supported for nano banana models
    });

    // Iterate through parts to find the image output
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
            return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};