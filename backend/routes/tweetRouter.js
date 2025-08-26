import express from 'express'
// import { Tweet } from '../models/tweetSchema.js';
import { getAllTweet, getFollowingTweet, getUserTweets, tweet } from '../controller/tweetController.js';
import { deleteTweet } from '../controller/tweetController.js';
import { likeOrDislike } from '../controller/tweetController.js';
import { Bookmark } from '../controller/tweetController.js';
import { Profile } from '../controller/userController.js';
import { isAuthenticated } from '../config/auth.js';


const router = express.Router();

// router.route("/create").post(isAuthenticated , Tweet);
router.route("/create").post(tweet);
router.route("/delete/:id").delete(deleteTweet);  //we use delete for deleting things
router.route("/like/:id").put(likeOrDislike);  //we use put fro updating things
router.route("/bookmark/:id").put(Bookmark);  //we use put fro updating things
router.route("/profile/:id").get(Profile);
router.route("/getalltweet/:id").get(getAllTweet);  
router.route("/followingtweet/:id").get(getFollowingTweet);  
router.route("/userTweet/:id").get(getUserTweets);  

export default router