import app from "./src/app.js";
import connectDB from "./src/config/database.js";

const PORT = 8000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
