import express from 'express';
import path from 'node:path';
import { modules, findModule } from './modules/index.js';

const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/modules', (req, res) => {
  res.json(modules.map(({ id, title, summary }) => ({ id, title, summary })));
});

app.get('/api/modules/:id', (req, res) => {
  const mod = findModule(req.params.id);
  if (!mod) return res.status(404).json({ error: 'Module introuvable' });
  res.json(mod);
});

// In production, serve the built React app.
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.resolve(import.meta.dirname, '../../client/dist');
  app.use(express.static(clientDist));
  app.get(/^(?!\/api\/).*/, (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
