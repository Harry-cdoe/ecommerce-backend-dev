import dotenv from "dotenv";
dotenv.config();

// centrilize db configeration at one line
export const dbConfig = {
    host: process.env.DB_HOST,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dialect: process.env.DB_DIALECT
}