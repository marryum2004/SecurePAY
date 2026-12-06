const express = require('express');
const cors = require('cors');
const authRoutes = require('./auth');
const vulnerableRoutes = require('./vulnerable_routes'); // <-- ADD THIS
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api', vulnerableRoutes); // <-- ADD THIS

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SecurePAY API is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});