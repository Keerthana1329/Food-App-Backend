const express = require("express");
const dbConnection = require("./config/dbconnection.config");
require("dotenv").config();
const cors = require("cors");
const saladRoutes = require("./routes/salad.routes");
const authRoutes = require("./routes/auth.routes");
const orderRoutes = require("./routes/order.routes");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/salad",saladRoutes);
app.use("/auth",authRoutes);
app.use("/order",orderRoutes);


dbConnection();
app.listen(process.env.port,() => {
    console.log(`server running on port ${process.env.port}`);
});