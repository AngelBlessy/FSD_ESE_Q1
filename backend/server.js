import express from "express";
import dotenv from "dotenv";
import { pool, initializeDatabase, testConnection } from "./database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Basic CORS middleware (only if absolutely needed for deployment)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Routes

// GET /movies - Retrieve all movies
app.get("/movies", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM movies ORDER BY created_at DESC"
    );
    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching movies:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching movies",
      error: error.message,
    });
  }
});

// POST /movies - Add a new movie
app.post("/movies", async (req, res) => {
  try {
    const { title, director, genre, release_year, rating } = req.body;

    // Validation
    if (!title || !director || !genre || !release_year) {
      return res.status(400).json({
        success: false,
        message: "Title, director, genre, and release year are required",
      });
    }

    if (rating && (rating < 0 || rating > 10)) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 0 and 10",
      });
    }

    const [result] = await pool.execute(
      "INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)",
      [title, director, genre, release_year, rating || null]
    );

    const [newMovie] = await pool.execute("SELECT * FROM movies WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json({
      success: true,
      message: "Movie added successfully",
      data: newMovie[0],
    });
  } catch (error) {
    console.error("Error adding movie:", error);
    res.status(500).json({
      success: false,
      message: "Error adding movie",
      error: error.message,
    });
  }
});

// PUT /movies/:id - Update an existing movie
app.put("/movies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, director, genre, release_year, rating } = req.body;

    // Check if movie exists
    const [existingMovie] = await pool.execute(
      "SELECT * FROM movies WHERE id = ?",
      [id]
    );

    if (existingMovie.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    // Validation
    if (rating && (rating < 0 || rating > 10)) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 0 and 10",
      });
    }

    // Build update query dynamically
    const updates = [];
    const values = [];

    if (title) {
      updates.push("title = ?");
      values.push(title);
    }
    if (director) {
      updates.push("director = ?");
      values.push(director);
    }
    if (genre) {
      updates.push("genre = ?");
      values.push(genre);
    }
    if (release_year) {
      updates.push("release_year = ?");
      values.push(release_year);
    }
    if (rating !== undefined) {
      updates.push("rating = ?");
      values.push(rating);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields to update",
      });
    }

    values.push(id);

    await pool.execute(
      `UPDATE movies SET ${updates.join(", ")} WHERE id = ?`,
      values
    );

    const [updatedMovie] = await pool.execute(
      "SELECT * FROM movies WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      message: "Movie updated successfully",
      data: updatedMovie[0],
    });
  } catch (error) {
    console.error("Error updating movie:", error);
    res.status(500).json({
      success: false,
      message: "Error updating movie",
      error: error.message,
    });
  }
});

// DELETE /movies/:id - Delete a movie
app.delete("/movies/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Check if movie exists
    const [existingMovie] = await pool.execute(
      "SELECT * FROM movies WHERE id = ?",
      [id]
    );

    if (existingMovie.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    await pool.execute("DELETE FROM movies WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Movie deleted successfully",
      data: existingMovie[0],
    });
  } catch (error) {
    console.error("Error deleting movie:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting movie",
      error: error.message,
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal server error",
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Start server
const startServer = async () => {
  try {
    // Test database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      console.error(
        "Failed to connect to database. Please check your database configuration."
      );
      process.exit(1);
    }

    // Initialize database and tables
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`🎬 Movies API: http://localhost:${PORT}/movies`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
