import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import arcjetMiddleware from "./middlewares/arcjet.middleware.js";

import productRouter from "./routes/product.routes.js";

import sql from "./config/db.js";
import { PORT as port } from "./config/env.js";


const App = express()

// 3rd party middlewares
App.use(express.json())
App.use(helmet())
App.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}))
App.use(morgan("dev"))

App.use(arcjetMiddleware())


// Routes
App.use('/api/products', productRouter)


const initDb = async () => {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
    console.log("Database initialized successfully");
  }
  catch (err) {
    console.error(`Error initializing database: ${err.message}`);
  }
}


// Server
initDb().then(() => {
  App.listen(port || 3000, () => {
    console.log(`API listening at http://localhost:${port || 3000}`);
  })
})