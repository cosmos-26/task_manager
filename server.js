require("dotenv").config({ path: "./.env" });
console.log("FULL ENV:", process.env);
console.log("ENV DEBUG:", process.env.MONGO_URI);
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(express.json());
app.use(cors());


connectDB();
const authRoute = require("./routes/auth");

console.log("TYPE OF AUTH ROUTE:", typeof authRoute);
console.log("AUTH ROUTE VALUE:", authRoute);

app.use("/api/auth", authRoute);
app.use("/api/tasks", require("./routes/task"));

app.get("/", (req, res) => {
  console.log("Root route hit"); 
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});