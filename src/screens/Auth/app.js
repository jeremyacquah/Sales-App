app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:19006'); // or '*'
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});