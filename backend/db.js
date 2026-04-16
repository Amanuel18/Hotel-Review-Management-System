const Pool = require("pg").Pool;
require("dotenv").config();

// This creates the connection configuration
const pool = new Pool({
  user: process.env.DB_USER,      // Reads from .env
  password: process.env.DB_PASSWORD, // Reads from .env
  host: process.env.DB_HOST,      // usually 'localhost'
  port: process.env.DB_PORT,      // usually 5432
  database: process.env.DB_NAME   // 'hotel_review_db'
});

module.exports = pool;