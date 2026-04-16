/*
const express = require("express");
const cors = require("cors");
const pool = require("./db");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ========================
// 1. AUTH ROUTES (Login & Register)
// ========================

// REGISTER (Default role = "user")
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userCheck = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (userCheck.rows.length > 0) return res.status(401).json("User already exists!");

    // Role ID 2 = User (Default)
    const newUser = await pool.query(
      "INSERT INTO users (name, email, password, role_id) VALUES ($1, $2, $3, 2) RETURNING *",
      [name, email, password] 
    );
    res.json(newUser.rows[0]);
  } catch (err) { console.error(err.message); }
});

// LOGIN (Check Email & Password)
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

    if (user.rows.length === 0) return res.status(401).json("User not found");
    
    // In a real app, use bcrypt here. For now, simple string comparison.
    if (user.rows[0].password !== password) {
        return res.status(401).json("Incorrect password");
    }

    // Return the user info (Frontend will save this to LocalStorage)
    res.json(user.rows[0]);
  } catch (err) { console.error(err.message); }
});

// ========================
// 2. HOTEL ROUTES (Search, Filter, Pagination)
// ========================

app.get("/api/hotels", async (req, res) => {
  try {
    // Get Query Params (defaults: page 1, limit 6, no search, no cat)
    const { page = 1, limit = 6, search = "", category = "" } = req.query;
    const offset = (page - 1) * limit;

    // Dynamic Query Building
    let query = `
      SELECT h.*, 
      COALESCE(AVG(r.rating), 0) AS average_rating, 
      COUNT(r.id) AS review_count
      FROM hotels h
      LEFT JOIN reviews r ON h.id = r.hotel_id
      WHERE h.name ILIKE $1 
    `;
    
    const queryParams = [`%${search}%`]; // $1
    
    if (category && category !== "All") {
        query += ` AND h.category = $2`;
        queryParams.push(category); // $2
    }

    query += ` GROUP BY h.id ORDER BY h.id LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`;
    
    queryParams.push(limit); // Limit
    queryParams.push(offset); // Offset

    const allHotels = await pool.query(query, queryParams);
    res.json(allHotels.rows);
  } catch (err) { console.error(err.message); }
});

app.get("/api/hotels/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const hotel = await pool.query("SELECT * FROM hotels WHERE id = $1", [id]);
    res.json(hotel.rows[0]);
  } catch (err) { console.error(err.message); }
});

app.post("/api/hotels", async (req, res) => {
    try {
      const { name, location, price_range, image_url, category, description } = req.body;
      const newHotel = await pool.query(
        "INSERT INTO hotels (name, location, price_range, image_url, category, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
        [name, location, price_range, image_url, category, description]
      );
      res.json(newHotel.rows[0]);
    } catch (err) { console.error(err.message); }
});

// ========================
// 3. REVIEW ROUTES
// ========================

app.get("/api/hotels/:id/reviews", async (req, res) => {
  try {
    const { id } = req.params;
    const reviews = await pool.query(
      `SELECT reviews.id, reviews.rating, reviews.comment, reviews.user_id, users.name 
       FROM reviews 
       JOIN users ON reviews.user_id = users.id 
       WHERE hotel_id = $1 ORDER BY reviews.id ASC`, 
      [id]
    );
    res.json(reviews.rows);
  } catch (err) { console.error(err.message); }
});

app.post("/api/hotels/:id/add-review", async (req, res) => {
  try {
    const { id } = req.params; 
    const { user_id, rating, comment } = req.body; 
    
    const newReview = await pool.query(
      "INSERT INTO reviews (hotel_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *",
      [id, user_id, rating, comment]
    );
    const user = await pool.query("SELECT name FROM users WHERE id = $1", [user_id]);
    res.json({ ...newReview.rows[0], name: user.rows[0].name });
  } catch (err) { console.error(err.message); }
});

app.put("/api/reviews/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { rating, comment } = req.body;
      await pool.query("UPDATE reviews SET rating = $1, comment = $2 WHERE id = $3", [rating, comment, id]);
      res.json("Review updated!");
    } catch (err) { console.error(err.message); }
});

app.delete("/api/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM reviews WHERE id = $1", [id]);
    res.json("Review was deleted!");
  } catch (err) { console.error(err.message); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => { console.log(`Server running on port ${PORT}`); });

*/


const express = require("express");
const cors = require("cors");
const pool = require("./db");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ========================
// 1. AUTH & USER ROUTES
// ========================

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userCheck = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (userCheck.rows.length > 0) return res.status(401).json("User already exists!");

    const newUser = await pool.query(
      "INSERT INTO users (name, email, password, role_id) VALUES ($1, $2, $3, 2) RETURNING *",
      [name, email, password] 
    );
    res.json(newUser.rows[0]);
  } catch (err) { console.error(err.message); }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check if user exists AND is not deleted
    const user = await pool.query("SELECT * FROM users WHERE email = $1 AND is_deleted = false", [email]);

    if (user.rows.length === 0) return res.status(401).json("User not found");
    if (user.rows[0].password !== password) return res.status(401).json("Incorrect password");

    res.json(user.rows[0]);
  } catch (err) { console.error(err.message); }
});

// GET ALL USERS (Admin: View non-deleted users)
app.get("/api/users", async (req, res) => {
  try {
    const users = await pool.query("SELECT * FROM users WHERE is_deleted = false ORDER BY id ASC");
    res.json(users.rows);
  } catch (err) { console.error(err.message); }
});

// SOFT DELETE USER
app.delete("/api/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("UPDATE users SET is_deleted = true WHERE id = $1", [id]);
        res.json("User soft deleted");
    } catch (err) { console.error(err.message); }
});

// CHANGE ROLE (User <-> Admin)
app.patch("/api/users/:id/role", async (req, res) => {
    try {
        const { id } = req.params;
        const { role_id } = req.body;
        await pool.query("UPDATE users SET role_id = $1 WHERE id = $2", [role_id, id]);
        res.json("Role updated");
    } catch (err) { console.error(err.message); }
});

// ========================
// 2. CATEGORY ROUTES
// ========================

app.get("/api/categories", async (req, res) => {
    try {
        const cats = await pool.query("SELECT * FROM categories WHERE is_deleted = false");
        res.json(cats.rows);
    } catch (err) { console.error(err.message); }
});

app.post("/api/categories", async (req, res) => {
    try {
        const { name } = req.body;
        const newCat = await pool.query("INSERT INTO categories (name) VALUES ($1) RETURNING *", [name]);
        res.json(newCat.rows[0]);
    } catch (err) { console.error(err.message); }
});

app.put("/api/categories/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        await pool.query("UPDATE categories SET name = $1 WHERE id = $2", [name, id]);
        res.json("Updated");
    } catch (err) { console.error(err.message); }
});

// SOFT DELETE CATEGORY (With Logic Check)
app.delete("/api/categories/:id", async (req, res) => {
    try {
        const { id } = req.params;
        
        // 1. Get Category Name first
        const catNameRes = await pool.query("SELECT name FROM categories WHERE id = $1", [id]);
        if(catNameRes.rows.length === 0) return res.status(404).json("Category not found");
        const categoryName = catNameRes.rows[0].name;

        // 2. Check if any ACTIVE hotel is using this category
        const check = await pool.query("SELECT * FROM hotels WHERE category = $1 AND is_deleted = false", [categoryName]);
        
        if (check.rows.length > 0) {
            return res.status(400).json("Cannot delete: This category is used by existing hotels.");
        }

        // 3. Soft Delete
        await pool.query("UPDATE categories SET is_deleted = true WHERE id = $1", [id]);
        res.json("Category deleted");
    } catch (err) { 
        console.error(err.message);
        res.status(500).json("Server error");
    }
});

// ========================
// 3. HOTEL ROUTES
// ========================

app.get("/api/hotels", async (req, res) => {
  try {
    const { search = "", category = "" } = req.query;
    
    let query = `
      SELECT h.*, 
      COALESCE(AVG(r.rating), 0) AS average_rating, 
      COUNT(r.id) AS review_count
      FROM hotels h
      LEFT JOIN reviews r ON (h.id = r.hotel_id AND r.is_deleted = false)
      WHERE h.is_deleted = false AND h.name ILIKE $1 
    `;
    
    const queryParams = [`%${search}%`]; 
    
    if (category && category !== "All") {
        query += ` AND h.category = $2`;
        queryParams.push(category); 
    }

    query += ` GROUP BY h.id ORDER BY h.id`;
    
    const allHotels = await pool.query(query, queryParams);
    res.json(allHotels.rows);
  } catch (err) { console.error(err.message); }
});

app.get("/api/hotels/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const hotel = await pool.query("SELECT * FROM hotels WHERE id = $1 AND is_deleted = false", [id]);
    res.json(hotel.rows[0]);
  } catch (err) { console.error(err.message); }
});

// ADD HOTEL
app.post("/api/hotels", async (req, res) => {
    try {
      const { name, location, price_range, image_url, category, description } = req.body;
      const newHotel = await pool.query(
        "INSERT INTO hotels (name, location, price_range, image_url, category, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
        [name, location, price_range, image_url, category, description]
      );
      res.json(newHotel.rows[0]);
    } catch (err) { console.error(err.message); }
});

// EDIT HOTEL
app.put("/api/hotels/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { name, location, price_range, image_url, category, description } = req.body;
      const updatedHotel = await pool.query(
        "UPDATE hotels SET name=$1, location=$2, price_range=$3, image_url=$4, category=$5, description=$6 WHERE id=$7 RETURNING *",
        [name, location, price_range, image_url, category, description, id]
      );
      res.json(updatedHotel.rows[0]);
    } catch (err) { console.error(err.message); }
});

// SOFT DELETE HOTEL
app.delete("/api/hotels/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("UPDATE hotels SET is_deleted = true WHERE id = $1", [id]);
        res.json("Hotel soft deleted");
    } catch (err) { console.error(err.message); }
});

// ========================
// 4. REVIEW ROUTES (Updated for Guests + Soft Delete)
// ========================

// GET REVIEWS
app.get("/api/hotels/:id/reviews", async (req, res) => {
  try {
    const { id } = req.params;
    // COALESCE logic: If users.name is null (guest), use reviews.visitor_name
    const reviews = await pool.query(
      `SELECT reviews.id, reviews.rating, reviews.comment, reviews.user_id, 
       COALESCE(users.name, reviews.visitor_name) as name
       FROM reviews 
       LEFT JOIN users ON reviews.user_id = users.id 
       WHERE hotel_id = $1 AND reviews.is_deleted = false
       ORDER BY reviews.id ASC`, 
      [id]
    );
    res.json(reviews.rows);
  } catch (err) { console.error(err.message); }
});

// ADD REVIEW (Handle Guests)
app.post("/api/hotels/:id/add-review", async (req, res) => {
  try {
    const { id } = req.params; 
    const { user_id, rating, comment, visitor_name } = req.body; 
    
    let newReview;
    let userName;

    if (user_id) {
        // SCENARIO A: Registered User
        const result = await pool.query(
            "INSERT INTO reviews (hotel_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *",
            [id, user_id, rating, comment]
        );
        newReview = result.rows[0];
        const userRes = await pool.query("SELECT name FROM users WHERE id = $1", [user_id]);
        userName = userRes.rows[0].name;
    } else {
        // SCENARIO B: Guest (No User ID, Use Visitor Name)
        const result = await pool.query(
            "INSERT INTO reviews (hotel_id, rating, comment, visitor_name) VALUES ($1, $2, $3, $4) RETURNING *",
            [id, rating, comment, visitor_name || "Anonymous Guest"]
        );
        newReview = result.rows[0];
        userName = visitor_name || "Anonymous Guest";
    }

    res.json({ ...newReview, name: userName });
  } catch (err) { console.error(err.message); }
});

// SOFT DELETE REVIEW (Was missing in your bottom section!)
app.delete("/api/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("UPDATE reviews SET is_deleted = true WHERE id = $1", [id]);
    res.json("Review was deleted!");
  } catch (err) { console.error(err.message); }
});

// EDIT REVIEW (Was missing in your bottom section!)
app.put("/api/reviews/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { rating, comment } = req.body;
      await pool.query("UPDATE reviews SET rating = $1, comment = $2 WHERE id = $3", [rating, comment, id]);
      res.json("Review updated!");
    } catch (err) { console.error(err.message); }
});

// START SERVER (Was commented out in your code!)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});