import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/db';

import creatorRoutes from './routes/creatorRoutes';
import videoRoutes from './routes/videoRoutes';
import storybookRoutes from './routes/storybookRoutes';
import applicationRoutes from './routes/applicationRoutes';

dotenv.config({ override: true });

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to Database
connectDB();

// API Routes
app.use('/api/v1/creators', creatorRoutes);
app.use('/api/v1/videos', videoRoutes);
app.use('/api/v1/storybooks', storybookRoutes);
app.use('/api/v1/applications', applicationRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'KiddoPlay API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
