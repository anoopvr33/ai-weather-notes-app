import { OAuth2Client } from "google-auth-library";
// import {sign} from "jsonwebtoken";
import pkg from "jsonwebtoken";
import db from "../config/db.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function googleLogin(req, res) {
  const { sign } = pkg;

  console.log("entered google");

  try {
    const { credential } = req.body;

    console.log("my cred", credential);
    if (!credential) {
      console.log("no cred");
      return res.status(400).json({
        message: "Credential is required",
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const { sub, email, name } = payload;

    const [rows] = await db.query("SELECT * FROM users WHERE email=?", [email]);

    let user;

    if (rows.length === 0) {
      console.log("row entered");

      const [result] = await db.query(
        `INSERT INTO users
                (name,email,google_id,password)
                VALUES(?,?,?,?)`,
        [name, email, sub, ""],
      );

      user = {
        id: result.insertId,
        name,
        email,
      };
    } else {
      console.log("row reject");
      user = rows[0];
    }

    const token = sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.status(201).json({
      message: "Login successful",
    });
  } catch (err) {
    console.log("err", err);
    res.status(500).json({
      message: err.message,
    });
  }
}
