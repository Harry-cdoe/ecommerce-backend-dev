import { Sequelize } from "sequelize";
import { dbConfig } from "./db.config.js";

export const sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    {
        host: dbConfig.host,
        dialect: dbConfig.dialect,
        logging: false,
    }
);

export const connectDB = async () => {
    try {    
        await sequelize.authenticate();
        console.log("Database Connected", process.env.DB_NAME);

        if (process.env.NODE_ENV === "development") {            
            await sequelize.sync();
        }
    } catch (error) {
        console.error("Database Connected Error ", error);
        throw error;
    }
};
