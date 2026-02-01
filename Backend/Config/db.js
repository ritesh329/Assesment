import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

let connection = null; 

export const getDB = async () => {
  if (connection) {
    return connection; 
  }

  try {
    connection = await mysql.createConnection({
      host:process.env.HOST,
      user:process.env.USER,
      password:process.env.PASSWORD,
      database:process.env.DATABASE,
    });

  
    await connection.query("SELECT 1");

    console.log("Database connected successfully");
    return connection;
  } catch (error) {
    console.error("Database connection failed:", error.message);
    throw error;
  }
};
