import { DataTypes } from "sequelize";
import { getSequelize } from "./index.js";

let sequelize = getSequelize();

const Auth = sequelize.define("authSchema", {
    email: {
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
},{
    timestamps: true
})

export default Auth;