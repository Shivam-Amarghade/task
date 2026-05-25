import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sql, config } from "../config/db.js";
import validator from "validator";
import transporter from "../middleware/maliGenerator.middleware.js";
import { setOTP, getOTP, clearOTP } from "../middleware/otp.middleware.js";

export const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    name = name?.trim();
   email = email?.trim();
   password = password?.trim();

  // 1. check empty
  if (!name || !email || !password) {
    return res.status(400).send("All fields required");
  }

  // 2. HTML TAG check (XSS protection)
  const htmlTagRegex = /<[^>]*>/;

  if (htmlTagRegex.test(name) || htmlTagRegex.test(email)) {
    return res.status(400).send("HTML tags not allowed");
  }

  // 3. email validation
  if (!validator.isEmail(email)) {
    return res.status(400).send("Invalid email format");
  }

  // 4. password rules
  if (password.length < 6) {
    return res.status(400).send("Password too weak");
  }

  // optional strong password check
  if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return res.status(400).send("Password must contain uppercase + number");
  }
    
  await sql.connect(config);

    const checkUser = await sql.query`
      SELECT * FROM Users WHERE email=${email}
    `;

    if (checkUser.recordset.length > 0) {
      return res.status(400).send("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await sql.query`
      INSERT INTO Users(name, email, password)
      VALUES(${name}, ${email}, ${hashedPassword})
    `;

    res.send("User Registered");

  } catch (err) {
    res.status(500).send(err.message);
  }
};


export const loginController = async (req, res) => {
  try {
    let { email, password } = req.body;

    // trim
    email = email?.trim();
    password = password?.trim();

    // empty check
    if (!email || !password) {
      return res.status(400).send("All fields required");
    }

    // email validation
    if (!validator.isEmail(email)) {
      return res.status(400).send("Invalid email format");
    }

    // password rules
    if (password.length < 6) {
      return res.status(400).send("Password too weak");
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      return res.status(400).send("Password must contain uppercase + number");
    }

    await sql.connect(config);

    const result = await sql.query`
      SELECT * FROM Users WHERE email=${email}
    `;
   

    const user = result.recordset[0];
     
    if (!user) {
      return res.status(404).send("User not found");
    }

    if(user.isActive){
        await sql.query`
  UPDATE Users
  SET isActive = 1,
      updatedAt = GETDATE()
  WHERE email = ${email}
`;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send("Invalid password");
    }

    // generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // store OTP (FIXED)
    setOTP(email, {
      otp,
      expiry: Date.now() + 5 * 60 * 1000
    });

    await transporter.sendMail({
      from: "0105cb221055@orienal.ac.in",
      to: email,
      subject: "Login OTP Verification",
      html: `<h1>${otp}</h1>`
    });

    return res.send("OTP Sent To Email");

  } catch (err) {
    return res.status(500).send(err.message);
  }
};


export const verifyController = async (req, res) => {
  const { email, otp } = req.body;

  const otpData = getOTP(email);
   
  if (Date.now() > otpData.expiry) {
      clearOTP(email);
      return res.status(400).send("OTP expired");
  }
  if (!otpData) {
    return res.status(400).send("OTP expired");
  }

  if (otpData != otp) {
    return res.status(400).send("Invalid OTP");
  }

  const token = jwt.sign(
    { email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  clearOTP(email);

  return res
    .cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 3600000
    })
    .send("Login Successful");
};


export const logoutController = async (req, res) => {
    await sql.query`
  UPDATE Users
  SET isActive = 0,
      updatedAt = GETDATE()
  WHERE email = ${req.user.email}
`;
  return res
    .clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    })
    .status(200)
    .send("Logout Successful");
};