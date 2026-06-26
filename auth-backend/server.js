import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import { notFound, errorHandler } from './middlewares/errorMiddleware.js';

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// --- Middlewares ---
// Secure Express apps by setting HTTP response headers
app.use(helmet()); 
// Enable CORS for frontend-backend communication
app.use(cors()); 
// HTTP request logger middleware
app.use(morgan('dev')); 
// Parse incoming JSON payloads
app.use(express.json()); 
// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// --- Security: Rate Limiting ---
// Limit each IP to 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: 'Too many requests from this IP, please try again after 15 minutes',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// Apply rate limiter to all requests (can also be scoped just to /api/auth)
app.use('/api/', limiter);

// --- Basic Routes ---
app.get('/', (req, res) => {
  res.send('Auth API is running...');
});

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

// --- Static Folder ---
// Serve the uploads folder statically so frontend can display the images
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// --- Error Handlers ---
app.use(notFound);
app.use(errorHandler);

// --- Server Setup ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
