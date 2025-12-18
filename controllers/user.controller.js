const UserModel = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const secret = process.env.SECRET;

exports.register = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send({
      message: "Please provide username & password",
    });
  }

  try {
    const existingUser = await UserModel.findOne({ username });
    if (existingUser) {
      return res.status(400).send({
        message: "This username already exists",
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const user = await UserModel.create({
      username,
      password: hashedPassword,
    });

    res.status(201).send({
      message: "User Registered Successfully",
      id: user._id,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Something went wrong while registering",
    });
  }
};

// --- Login Function ---
exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const userDoc = await UserModel.findOne({ username });
    if (!userDoc) {
      return res.status(404).send({ message: "User Not Found" });
    }

    const isPasswordMatched = bcrypt.compareSync(password, userDoc.password);
    if (!isPasswordMatched) {
      return res.status(401).send({ message: "Invalid credentials" });
    }

    jwt.sign({ username, id: userDoc._id }, secret, {}, (err, token) => {
      if (err) {
        return res.status(500).send({
          message: "Internal server error: Authentication failed",
        });
      }

      res.status(200).send({
        message: "User logged in successfully",
        id: userDoc._id,
        username: userDoc.username,
        accessToken: token,
      });
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Some errors occurred while logging in",
    });
  }
};
