import bcrypt from 'bcryptjs';
import { getDB } from "../Config/db.js";
import jwt from "jsonwebtoken";
export const LoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
  

    if ( !email || !password) {
      return res
        .status(400)
        .json({ message: " Email and Password are required" });
    }

    const db = await getDB();
    const [rows] = await db.query(
      "SELECT * FROM authentication WHERE email=?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
    });

  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const SignUpController = async (req, res) => {
  try {
      const db = await getDB();
    const { name, email, password } = req.body; 

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, Email and Password are required" });
    }

    const checkQuery = "SELECT * FROM  authentication WHERE email = ?";
    const [existingUsers] = await db.execute(checkQuery, [email]);
     
    if (existingUsers.length > 0) {
      return res
        .status(409)
        .json({ message: "Email already in use" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const insertQuery = "INSERT INTO  authentication (name, email, password) VALUES (?, ?, ?)";
    const [result] = await db.execute(insertQuery, [name, email, hashedPassword]);  

    return res
      .status(201)
      .json({ message: "User registered successfully", userId: result.insertId });
  } catch (error) {
    console.error("SignUp Error:", error);
    return res
      .status(500)
      .json({ message: "Internal server error" });
  }
}