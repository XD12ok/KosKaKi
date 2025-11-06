import express from "express";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(express.json());

//koneksi
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: {rejectUnauthorized: false} });

//test route
app.get("/", (req, res) => {
    res.send("Server jalan bos");
})

//test db
app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW() AS time");
        res.json({ success: true, server_time: result.rows[0].time });
    } catch (err) {
        console.error("Database connection error:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));