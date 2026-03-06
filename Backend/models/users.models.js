import { DataTypes } from "sequelize";
import { getSequelize } from "./index.js";

let sequelize = getSequelize();

const Patient = sequelize.define("userData", {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING(15),
        allowNull: false
    },
    gender: {
        type: DataTypes.STRING,
    },
    birthday: {
        type: DataTypes.STRING
    },
    address: {
        type: DataTypes.STRING
    },

}, {
    timestamps: false
})

export default Patient;