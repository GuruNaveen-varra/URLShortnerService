import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import db from "../db/drizzle.Connect.js";
import { customersTable } from "../Models/Schema.js";
import { or, eq } from "drizzle-orm";

export const login = async (req, res) => {
  try {
    let { identifier, password } = req.body;

    // 1. Validate input
    if (!identifier || !password) {
      return res.status(400).json({
        message: "Identifier and password required",
      });
    }

    identifier = identifier.toLowerCase();

    // 2. Find user (username OR email)
    const user = await db.query.customersTable.findFirst({
      where: (users, { or, eq }) =>
        or(eq(users.username, identifier), eq(users.emailId, identifier)),
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // 4. Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.emailId,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    // 5. Send response
    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.emailId,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server error",
    });
  }
};
