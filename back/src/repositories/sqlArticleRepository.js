//
//  This repository shall:
//  - Connect to the database (using the pool provided by the database.js)
// -  Perfrom the SQL querries to implement the bellow API
//
import { pool } from "../utils/database.js";

// Get all articles
export async function getArticles() {
    // TODO
    const [results] = await pool.query("SELECT * FROM articles");
    return results;
}

// Get one article by ID
export async function getArticleById(id) {
    // TODO
    const [results] = await pool.query("SELECT * FROM articles WHERE id = ?", [id]);
    return results[0];
}

// Create a new article
export async function createArticle(article) {
    // TODO
    const { title, content, journalist, category } = article;
    const [result] = await pool.query(
        "INSERT INTO articles (title, content, journalist, category) VALUES (?, ?, ?, ?)",
        [title, content, journalist, category]
    );
    return { id: result.insertId, ...article };
}

// Update an article by ID
export async function updateArticle(id, updatedData) {
    // TODO
    const [exists] = await pool.query("select * from articles where id = ?", [id]);
    if (exists.length === 0) {
        return false;
    }
    // Update the article with partial data (only the provided fields)
    const { title, content, journalist, category } = updatedData;
    await pool.query(
        "UPDATE articles SET title = ?, content = ?, journalist = ?, category = ? WHERE id = ?",
        [title, content, journalist, category, id]
    );
    return { id, ...updatedData };
}

// Delete an article by ID
export async function deleteArticle(id) {
    // TODO
    const [result] = await pool.query("DELETE FROM articles WHERE id = ?", [id]);
    return result.affectedRows > 0; 
}


