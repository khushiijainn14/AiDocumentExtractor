const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({origin: "http://localhost:5173"}));
app.use(express.json());

const reportRoutes = require("./routes/reportRoute"); 
app.use("/api/reports", reportRoutes);

const PORT = process.env.PORT 

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
