import { createApp } from './app.js';

const port = process.env.PORT ?? 3000;

createApp().listen(port, () => {
  console.log(`PasadaBook is running at http://localhost:${port}`);
});
