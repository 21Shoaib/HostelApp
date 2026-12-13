import seeder from "./seeder.js";
import sequelize from "../config/database.js";

try {
    await sequelize.authenticate();

    console.log("Database connected successfully!");

    const command = process.argv[2];

    if (command === "down") {
        await seeder.down();
    } else {
        await seeder.up();
    }

} catch (error) {
    console.error("Seeder error:", error);
    process.exitCode = 1;
} finally {
    await sequelize.close();
}