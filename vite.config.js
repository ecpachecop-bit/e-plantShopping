import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Rutas relativas para Skills Network Labs y GitHub Pages.
export default defineConfig({ base: './', plugins: [react()] });
