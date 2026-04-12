// importer express
import express from 'express';
import booksRouter from './routes/books_routes.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors'
import categoriesRouter from './routes/categories_routes.js';

dotenv.config();

// Démarrer express
const app = express();
app.use(cors({origin:"http://localhost:5173"}))

app.use(express.json());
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