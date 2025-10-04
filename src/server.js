// src/server.js
require('dotenv').config();
const express = require('express');

// SWAGGER IMPORTS
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger.yaml'); // Load the YAML file

const cors = require('cors');
const helmet = require('helmet');

// Import all routes
const authRoutes = require('./routes/auth');
const storyRoutes = require('./routes/stories');
const playRoutes = require('./routes/play');
const uploadRoutes = require('./routes/uploads');
const leaderboardRoutes = require('./routes/leaderboard');

const app = express();

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Global Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Serve static files for image uploads (e.g., http://localhost:4000/uploads/filename)
app.use('/uploads', express.static('uploads')); 

// Route Middlewares
app.use('/api/auth', authRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/play', playRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

// Error Handling (basic)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));