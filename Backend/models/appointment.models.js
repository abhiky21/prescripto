import { DataTypes } from "sequelize";
import { getSequelize } from "./index.js";

let sequelize = getSequelize();

const Appointment = sequelize.define("Appointment", {
  doctor: { type: DataTypes.STRING },
  date: { type: DataTypes.STRING },
  department: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, defaultValue: "pending" },
},
{
    timestamps: false,
}
);

export default Appointment;
