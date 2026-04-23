const express = require('express');
const cors = require('cors');
const app = express();

// allow only local dev origin (safer) or use origin: true for all
app.use(cors({ origin: 'http://localhost:19006', credentials: true }));

app.use(express.json());

// ensure preflight responses for custom headers/methods
app.options('*', cors({ origin: 'http://localhost:19006', credentials: true }));

// ... your routes ...
app.listen(5000);