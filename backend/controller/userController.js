import { User } from "../models/userSchema.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config({
  path: "../.env",
});

export const Register = async (req, res) => {
  try {
    const { name, userName, email, password } = req.body;

    if (!name || !userName || !email || !password) {
      return res.json({
        message: "all fileds are requires",
        success: false,
      });
    }

    const user = await User.findOne({ email });

    if (user) {
      return res.json({
        massage: "user already exists",
        success: false,
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 14);

    await User.create({ name, userName, email, password: hashedPassword });

    res.json({
      massage: "account created successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        massage: "all filed shuld be filled",
        success: false,
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        message: "user is not existes",
        success: false,
      });
    }

    const hasPassword = await bcryptjs.compare(password, user.password);
    if (!hasPassword) {
      return res.json({
        message: "email or password is incorrect",
        success: false,
      });
    }

    const token = jwt.sign({ userId: user._id }, process.env.TOKEN_SECRET, {
      expiresIn: "1d",
    });
    return res.json({
      massage: "wellcome back " + user.name,
      user,
      success: true,
      token,
    });
  } catch (error) {
    console.log(error);
  }
};

export const logout = (req, res) => {
  res.cookie("token", "", { expires: new Date(Date.now()) });

  return res.json({
    message: "user successfully logged out",
    success: true,
  });
};

export const Profile = async (req, res) => {
  try {
    const userId = req.params.id;
    const profile = await User.findById(userId).select("-password");
    res.status(200).json({
      profile,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getOtherUser = async (req, res) => {
  try {
    const { id } = req.params;
    const resUser = await User.find({ _id: { $ne: id } }).select("-password");

    if (!resUser) {
      return res.status(404).json({
        massage: "user is not avalable",
        success: false,
      });
    } else {
      return res.status(200).json({
        resUser,
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const Follow = async (req, res) => {
  try {
    const userid = req.params.id; //from peremiter
    const likedUserId = req.body.id; // what ever id you will pass 
    const likeduser = await User.findById(likedUserId);
    const likingUser = await User.findById(userid);

    if (!likeduser.followers.includes(likingUser)) {
      await likeduser.updateOne({ $push: { followers: likingUser } });
      await likingUser.updateOne({ $push: { following: likeduser } });
      return res.json({
        message: `${likingUser.name} following ${likeduser.name}`,
      });
    } else {
      return res.json({
        message: `${likingUser.name} already following ${likeduser.name}`,
        success: true,
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const unFollow = async (req, res) => {
  try {
    const userid = req.params.id;
    const likedUserId = req.body.id;
    const likeduser = await User.findById(likedUserId);
    const likingUser = await User.findById(userid);

    if (likeduser.followers.includes(likingUser)) {
      await likeduser.updateOne({ $pull: { followers: likingUser } });
      await likingUser.updateOne({ $pull: { following: likeduser } });
      return res.json({
        message: `${likingUser.name} unfollowed ${likeduser.name}`,
      });
    } else {
      return res.json({
        message: `${likingUser.name} already following ${likeduser.name}`,
        success: true,
      });
    }
  } catch (error) {
    console.log(error);
  }
};