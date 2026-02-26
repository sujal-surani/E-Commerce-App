import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

const updateDataPlugin = () => ({
  name: 'update-data',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/api/saveData' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
          try {
            const { products, users } = JSON.parse(body);
            const dataFilePath = path.resolve(__dirname, 'src/data/index.js');

            let fileContent = '';
            if (products && users) {
              fileContent = `export const initialProducts = ${JSON.stringify(products, null, 4)};\n\nexport const mockUsers = ${JSON.stringify(users, null, 4)};\n`;
              fs.writeFileSync(dataFilePath, fileContent);
            }
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: true }));
          } catch (e) {
            console.error("Error saving data:", e);
            res.statusCode = 500;
            res.end(JSON.stringify({ success: false, error: e.message }));
          }
        });
        return;
      }
      next();
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), updateDataPlugin()],
})
