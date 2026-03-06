import jwt from "jsonwebtoken";
import { loginService, registerService } from "../services/auth.service.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await loginService(email, password);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

  return res.json({
    success: true,
    message: "Login success",
    authToken: token,
    user: {
      id: user.id,
      email: user.email,
    },
  });
};

export const register = async (req, res) => {
  try {

    if (!req.body) {
      return res.status(400).json({ message: "Request body missing" });
    }

    const {name, email, password, phone } = req.body;

    if ( !name || !email || !password || !phone) {
      return res.status(404).json({ message: "Email and password required" });
    }

    const user = await registerService(req.body);
    if (!user) {
      return res.status(409).json({ message: "User already exists" });
    }

    const token = jwt.sign(
        {
          id: user.id,
          email: user.email},
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN}
    );

    res.status(201).json({
        success: true,
        message: "User register successfully",
        authToken: token,
        user: {
            id: user.id,
            email: user.email,
        },
    });
  } catch (error) {
    console.error("REGISTER CONTROLLER ERROR:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
