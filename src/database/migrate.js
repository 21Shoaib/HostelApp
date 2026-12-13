import migrator from "./migrator.js";
import sequelize from "../config/database.js";

try {
    await sequelize.authenticate();

    console.log("Database connected successfully!");

    const command = process.argv[2];

    if (command === "down") {
        await migrator.down();
    } else {
        await migrator.up();
    }

} catch (error) {
    console.error("Migration error:", error);
    process.exitCode = 1;
} finally {
    await sequelize.close();
}