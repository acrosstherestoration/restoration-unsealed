import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {defineConfig, loadEnv, Plugin} from 'vite';
import {renderGeminiSkillStaticHtml} from './src/data/geminiSkillContent';

function staticRoutesPlugin(): Plugin {
  return {
    name: 'static-routes-plugin',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

      // GitHub Pages SPA fallback
      fs.writeFileSync(path.join(distDir, '404.html'), indexHtml, 'utf-8');

      // Direct HTTP 200 entry for /gemini-skill with pre-rendered semantic HTML
      const geminiSkillDir = path.join(distDir, 'gemini-skill');
      fs.mkdirSync(geminiSkillDir, {recursive: true});
      const staticBody = renderGeminiSkillStaticHtml();
      const geminiSkillHtml = indexHtml
        .replace(
          '<title>Restoration Unsealed</title>',
          '<title>Gemini Skill (restoration-unsealed) | Restoration Unsealed</title>',
        )
        .replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);
      fs.writeFileSync(path.join(geminiSkillDir, 'index.html'), geminiSkillHtml, 'utf-8');
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: '/',
    plugins: [react(), tailwindcss(), staticRoutesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
