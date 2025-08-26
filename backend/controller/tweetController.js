import { json } from "express";
import { Tweet } from "../models/tweetSchema.js";
import { User } from "../models/userSchema.js";

export const tweet = async (req, res) => {
  try {
    const { description, userId } = req.body;

    if (!description || !userId) {
      return res.json({
        message: "All fields should be filled",
        success: false,
      });
    }
    const user = await User.findById(userId);
    await Tweet.create({ description, userId, userDetails: user });

    return res.json({
      message: "Tweet has been stores successfully",
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error",
      success: false,
    });
  }
};

export const deleteTweet = async (req, res) => {
  try {
    const { id } = req.params;
    await Tweet.findByIdAndDelete(id);
    res.status(200).json({
      massage: "Tweet has been deleted successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const likeOrDislike = async (req, res) => {
  try {
    const userId = req.body.id; //who is user 
    const tweetId = req.params.id; //over that tweet
    const tweet = await Tweet.findById(tweetId);

    if (!tweet) {
      return res.status(404).json({
        message: "Tweet not found",
        success: false,
      });
    }

    if (tweet.like.includes(userId)) {
      await Tweet.findByIdAndUpdate(tweetId, { $pull: { like: userId } });
      res.json({
        massage: "tweet was disliked",
        success: true,
      });
    } else {
      await Tweet.findByIdAndUpdate(tweetId, { $push: { like: userId } });
      res.json({
        massage: "tweet was liked",
        success: true,
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const Bookmark = async (req, res) => {
  try {
    const userId = req.body.id;
    const tweetId = req.params.id; //jkjkjkjk
    const user = await User.findById(tweetId);

    if (user.bookmark.includes(userId)) {
      await User.findByIdAndUpdate(tweetId, { $pull: { bookmark: userId } });
      res.json({
        massage: "bookmark was created",
        success: true,
      });
    } else {
      await User.findByIdAndUpdate(tweetId, { $push: { bookmark: userId } });
      res.json({
        massage: "bookmark was created",
        success: true,
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const getAllTweet = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id); //user scema
    const userTweet = await Tweet.find({ userId: id });
    const getFollowingTweet = await Promise.all(
      user.following.map((follow) => Tweet.find({ userId: follow }))
    );
    res.json({
      tweetss: userTweet.concat(...getFollowingTweet),
    });
  } catch (error) {
    console.log(error);
  }
};

export const getFollowingTweet = async (req, res) => {
  try {
    const id = req.params.id;
    const userTweet = await User.findById(id);
    const followingTweet = await Promise.all(
      userTweet.following.map((tweetid) => {
        return Tweet.find({ userId: tweetid });
      })
    );
    res.json({
      followingTweet,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getUserTweets = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await Tweet.find({userId:id});
    res.json({
      user,
    })
  } catch (error) {
    console.log(error);
  }
};
