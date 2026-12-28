import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pool from "./config/db.js";

import userRoute from "./routes/userRoute.js";
import errorHandling from "./middleware/errorHandler.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 3001;

// middleware

app.use(express.json());
app.use(cors());

// Routes

app.use("/api", userRoute);

// Error Handling Middleware

app.use(errorHandling);

// Create table

createUserTable();

// testing POSTGRES

app.get("/", async (req, res) => {
  const result = await pool.query("SELECT current_database()");

  res.send(`The database name is: ${result.rows[0].current_database}`);
});

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}/`);
});
