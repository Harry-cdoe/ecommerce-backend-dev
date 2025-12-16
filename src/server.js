import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { connectDB, sequelize } from "./config/database.js";

const PORT = process.env.PORT;

const startServer = async function () {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("DB Error: ", err);
        process.exit(1);
    }
};

startServer();
