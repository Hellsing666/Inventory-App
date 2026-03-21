/**
 * Main application entry point for the Manga Nexus Backend.
 * Sets up Express server, middleware, routes, and database initialization.
 * Deployment ready.
 */
import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";

import mangaRoutes from "./routes/mangaRoutes.js";
import { sql } from "./config/db.js";
import { aj } from "./lib/arcjet.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

// For production, you may want to restrict CORS to your frontend URL:
// app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(cors());

app.use(async (req, res, next) => {
  try {
    const decision = await aj.protect(req, {
      requested: 1,
    });

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        res.status(429).json({ error: "Too Many Requests" });
      } else if (decision.reason.isBot()) {
        res.status(403).json({ error: "Bot access denied" });
      } else {
        res.status(403).json({ error: "Forbidden" });
      }
      return;
    }

    if (
      decision.results.some(
        (result) => result.reason.isBot() && result.reason.isSpoofed()
      )
    ) {
      res.status(403).json({ error: "Spoofed bot detected" });
      return;
    }

    next();
  } catch (error) {
    console.log("Arcjet error", error);
    next(error);
  }
});

/**
 * Initialize all API routes for manga resources under /api/mangas.
 */
app.use("/api/mangas", mangaRoutes);

/**
 * Asynchronously initializes the database schema, creating the 'mangas' table 
 * if it does not already exist with the required full schema.
 */
async function initDB() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS mangas (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(255) NOT NULL,
        volume INTEGER,
        condition VARCHAR(50) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image VARCHAR(255) NOT NULL,
        quantity INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    console.log("Database initialized successfully");
  } catch (error) {
    console.log("Error initDB", error);
  }
}

initDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log("Server is running on port " + PORT);
  });
});
