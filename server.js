require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./config/db");

const errorHandler = require("./middleware/errorMiddleware");

const app = express();
app.use(express.json());

connectDB();

// give out frontend (public/)
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/movies", require("./routes/movieRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));

// global error handler
app.use(errorHandler);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});
