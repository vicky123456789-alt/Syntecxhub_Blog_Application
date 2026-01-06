const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/posts");

dotenv.config();

const app = express();

// ===== MIDDLEWARE (ORDER MATTERS) =====
app.use(cors());
app.use(express.json());

// ===== ROUTES =====
app.get("/", (req, res) => {
    res.send("API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);


// ===== DATABASE =====
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) =>
        console.error("MongoDB connection failed:", err.message)
    );

// ===== SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
