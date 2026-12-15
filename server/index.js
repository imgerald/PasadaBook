import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

const port = process.env.PORT ?? 3000;
const databaseFile = fileURLToPath(new URL('../data/pasadabook.db', import.meta.url));

createApp(databaseFile).listen(port, () => {
  console.log(`PasadaBook is running at http://localhost:${port}`);
});
