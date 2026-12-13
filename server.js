import dotenv from "dotenv";
import app from "./src/app.js";

import sequelize from "./src/config/database.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

try {
    await sequelize.authenticate();
    console.log("Database connected successfully ✅");
} catch (error) {
    console.error("Database connection failed ❌", error.message);
}

app.listen(PORT, (req, res) => {
    console.log(`Server is running at PORT ${PORT} 😁`)
})