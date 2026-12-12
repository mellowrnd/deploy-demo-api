import express from 'express';

const app = express();
const started = new Date().toISOString();

app.get('/', (_req, res) => {
  res.json({ app: 'deploy-demo-api', version: process.env.npm_package_version ?? 'unknown', node: process.version, started, greeting: process.env.GREETING ?? 'hello', deployed: 'automatically, on git push' });
});

app.get('/health', (_req, res) => {
  res.send('ok');
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, process.env.HOST ?? '127.0.0.1', () => {
  console.log(`deploy-demo-api listening on ${process.env.HOST ?? '127.0.0.1'}:${port}`);
});
