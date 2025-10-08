import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/postRoutes.js";

dotenv.config(); // ✅ loads variables from .env

const app = express();

app.use(cors());            // ✅ allow frontend requests
app.use(express.json());    // ✅ parse JSON body

app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 5000;

// ✅ connect to MongoDB using the MONGO_URI from .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
