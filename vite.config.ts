import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carga las variables de entorno, incluyendo .env.local
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    // IMPORTANTE: Esto permite que la app funcione dentro de la carpeta /recomendador/
    base: './',
    plugins: [react()],
    define: {
      // Mapeamos tu variable GEMINI_API_KEY a la variable interna API_KEY
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY || env.API_KEY),
      'process.env': {} 
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
    }
  }
})