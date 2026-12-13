import { Umzug, SequelizeStorage } from "umzug";
import sequelize from "../config/database.js";

const migrator = new Umzug({
    // Location of migration files
    migrations: {
        glob: "src/migrations/*.js",
    },

    // Sequelize database connection
    context: sequelize.getQueryInterface(),

    // Track executed migrations in PostgreSQL
    storage: new SequelizeStorage({
        sequelize,
        tableName: "SequelizeMeta",
    }),

    logger: console,
});

export default migrator;