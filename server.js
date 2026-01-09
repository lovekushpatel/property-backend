import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './src/config/db.js';
import apiRoutes from './src/routes/index.js';
import { notFound, errorHandler } from './src/middleware/errorMiddleware.js';

dotenv.config();
connectDB();

const app = express();

// 1. CORS Setup (Allow Frontend)
app.use(cors({
  origin: ["http://localhost:8080", "http://127.0.0.1:8080"], // Frontend URL
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// 2. Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. API Routes
app.use('/api', apiRoutes);

// 4. Test Route
app.get('/', (req, res) => {
  res.send('API is running successfully...');
});

// 5. Error Handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});