import express from "express";
import {
  Follow,
  getOtherUser,
  // getUser,
  Register,
  unFollow,
} from "../controller/userController.js";
import { login } from "../controller/userController.js";
import { logout } from "../controller/userController.js";
import { Profile } from "../controller/userController.js";

const router = express.Router();
router.route("/register").post(Register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/:id").get(Profile);
router.route("/otheruser/:id").get(getOtherUser);
router.route("/follow/:id").post(Follow);
router.route("/unfollow/:id").post(unFollow);

export default router;
