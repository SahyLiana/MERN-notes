import express from "express";
import notesRoutes from "./routes/notes.route.js";
import { connectDB } from "./config/db.js";
import ratelimiter from "./middleware/ratelimiter.js";
import cors from "cors";

import path from "path";

import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

//middleware
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    }),
  );
}

app.use(express.json()); // this will parse the JSON bodies: req.body
app.use(ratelimiter);

//custom middleware
// app.use((req, res, next) => {
//   console.log(`We just got a request, ${req.method},${req.url}`);
//   next();
// });

app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist"))); // serve our frontend as a static asset

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
  });
});

// mongodb+srv://lianasandramahery_db_user:bpa6fsjD8vCyG8yg@cluster0.nsltove.mongodb.net/?appName=Cluster0
