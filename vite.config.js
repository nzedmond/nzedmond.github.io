import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// nzedmond.github.io is a user site served from the domain root, so base is '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
