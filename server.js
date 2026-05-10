
require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");
const apiRoutes = require("./routes/api");
const cors = require("cors");

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", apiRoutes);

app.listen(PORT, () => {
    console.log(`🚀Server is running on port ${PORT}`);
});
