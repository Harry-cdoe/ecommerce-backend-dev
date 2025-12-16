import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Cart = sequelize.define("Cart", {
    userId: {
        type: DataTypes.INTEGER, allowNull: false
    }
})