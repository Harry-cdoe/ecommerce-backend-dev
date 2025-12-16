import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Order = sequelize.define("Order",
    {
        userId: {
            type: DataTypes.INTEGER, allowNull: false
        },
        totalAmount: {
            type: DataTypes.FLOAT, allowNull: false
        },
        status: {
            type: DataTypes.STRING, defaultValue: "CREATED"
        }
    }
);