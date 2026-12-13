import { Umzug, SequelizeStorage } from "umzug";
import sequelize from "../config/database.js";

const seeder = new Umzug({
    // Location of seeder files
    migrations: {
        glob: "src/seeders/*.js",
    },

    context: sequelize.getQueryInterface(),

    // Track executed seeders separately
    storage: new SequelizeStorage({
        sequelize,
        tableName: "SequelizeSeeders",
    }),

    logger: console,
});

export default seeder;