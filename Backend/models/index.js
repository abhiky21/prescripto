import { Sequelize } from "sequelize";

let sequelize;

export const getSequelize = () => {
  if (!sequelize) {
    sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASS,
      {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: "mysql",
        logging: false,
      },
    );
  }
  return sequelize;
};

export const connectDB = async () => {
  try {
    const sequelize = getSequelize();

    await sequelize.authenticate();
    console.log("MySQL Connected.");

    await import("./associations.js");

    await sequelize.sync();
    console.log("Models Synced");
  } catch (error) {
    console.error("DB Error:", error);
  }
};
