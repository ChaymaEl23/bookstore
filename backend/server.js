// importer express
import express from 'express';
import booksRouter from './routes/books_routes.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors'
import categoriesRouter from './routes/categories_routes.js';
import authRouter from './routes/auth_routes.js';

dotenv.config();

// Démarrer express
const app = express();
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    // Allow all localhost origins for development
    if (origin.startsWith('http://localhost:')) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  }
}))

app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/books", booksRouter);
app.use("/api/categories", categoriesRouter);

try {
    console.log("DB_URI:", process.env.DB_URI);
  await mongoose.connect(process.env.DB_URI);

  app.listen(5000, () => {
    console.log("server is running");
  });

} catch (error) {
  console.log(error);
}