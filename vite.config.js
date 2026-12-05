import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  plugins: [react(),
  // base: '/buscasofa/',
      {
        name: 'estaciones-proxy-fallback',
        configureServer(server) {
          server.middlewares.use('/EstacionesTerrestres', async (req, res) => {
            try {
              const upstream = await fetch(
                'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/',
                {
                  headers: { Accept: 'application/json' },
                  signal: AbortSignal.timeout(2000),
                }
              );
              if (!upstream.ok) throw new Error(`HTTP ${upstream.status}`);
              const text = await upstream.text();
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(text);
            } catch {
              const localPath = path.resolve('cypress/fixtures/fuel_data.json');
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              fs.createReadStream(localPath).pipe(res);
            }
          });
        },
      },
    ],
})
