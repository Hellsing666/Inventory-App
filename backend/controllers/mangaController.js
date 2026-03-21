import { sql } from "../config/db.js";

/**
 * Retrieves all manga listings from the database, ordered by creation date descending.
 */
export const getAllMangas = async (req, res) => {
  try {
    const mangas = await sql`SELECT * FROM mangas ORDER BY created_at DESC`;
    res.status(200).json({ success: true, data: mangas });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to retrieve mangas" });
  }
};

/**
 * Creates a new manga listing provided all required fields exist.
 */
export const createManga = async (req, res) => {
  try {
    const { title, author, volume, condition, price, image, quantity } = req.body;
    if (!title || !author || !condition || !price || !image) {
      return res
        .status(400)
        .json({ success: false, message: "Required fields are missing" });
    }

    const qty = quantity !== undefined ? quantity : 1;
    const newManga =
      await sql`INSERT INTO mangas (title, author, volume, condition, price, image, quantity) VALUES (${title}, ${author}, ${volume}, ${condition}, ${price}, ${image}, ${qty}) RETURNING *`;
    res.status(201).json({ success: true, data: newManga[0] });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to create manga listing" });
  }
};

/**
 * Retrieves a single manga listing by its unique ID.
 */
export const getManga = async (req, res) => {
  const { id } = req.params;
  try {
    const manga = await sql`SELECT * FROM mangas WHERE id = ${id}`;
    res.status(200).json({ success: true, data: manga[0] });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to retrieve manga" });
  }
};

/**
 * Updates an existing manga listing by its unique ID.
 */
export const updateManga = async (req, res) => {
  const { id } = req.params;
  const { title, author, volume, condition, price, image, quantity } = req.body;
  const qty = quantity !== undefined ? quantity : 1;
  try {
    const updatedManga =
      await sql`UPDATE mangas SET title = ${title}, author = ${author}, volume = ${volume}, condition = ${condition}, price = ${price}, image = ${image}, quantity = ${qty} WHERE id = ${id} RETURNING *`;
    if (updatedManga.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Manga not found" });
    }
    res.status(200).json({ success: true, data: updatedManga[0] });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to update manga" });
  }
};

/**
 * Deletes a manga listing from the database by its unique ID.
 */
export const deleteManga = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedManga = await sql`DELETE FROM mangas WHERE id = ${id}`;
    if (deletedManga.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Manga not found" });
    }
    res.status(204).json({ success: true, data: deletedManga });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to delete manga" });
  }
};

/**
 * Updates only the quantity of a manga listing by its unique ID.
 */
export const updateQuantity = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  
  if (quantity === undefined) {
    return res.status(400).json({ success: false, message: "Quantity is required" });
  }

  try {
    const updatedManga = await sql`UPDATE mangas SET quantity = ${quantity} WHERE id = ${id} RETURNING *`;
    
    if (updatedManga.length === 0) {
      return res.status(404).json({ success: false, message: "Manga not found" });
    }
    
    res.status(200).json({ success: true, data: updatedManga[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update quantity" });
  }
};
