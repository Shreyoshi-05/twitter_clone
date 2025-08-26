import React, { useState } from "react";
import { RiGalleryFill } from "react-icons/ri";
import { FiMessageCircle } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa6";
import { FaComment } from "react-icons/fa";
import { MdBookmarks } from "react-icons/md";

import { HiMiniTrash } from "react-icons/hi2";
import useGetMyTweets from "../../hooks/useGetMyTweets";
import { useDispatch, useSelector } from "react-redux";
import { TWEET_API_END_POINT_NEW } from "../../utils/constant";
import { IoMdHeart } from "react-icons/io";
import axios from "axios";
import toast from "react-hot-toast";
import { getLikeTweet, getRefresh } from "../../redux/tweetSlice";
import useGetOtherUser from "../../hooks/useGetOtherUser";
import useGetFollowingTweet from "../../hooks/useGetFollowingTweet";



const Middle = () => {
  const [forYou, setForYou] = useState(true);
  const [description, setDescription] = useState("");
  const { user } = useSelector((store) => store.user);
  const { tweets,otheruSerTweet,followingTweet } = useSelector((store) => store.tweet);
  useGetMyTweets(user?._id);
  useGetOtherUser(user?._id);
  useGetFollowingTweet(user?._id);

  console.log(followingTweet.flat());
  const TweetFollowing = followingTweet.flat();

  const dispatch = useDispatch();

  async function handelPost() {
    try {
      const res = await axios.post(`${TWEET_API_END_POINT_NEW}/create`, {
        description,
        userId: user._id,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setDescription("");
        dispatch(getRefresh());
      } else {
        console.log("error happened");
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function handelLike(id) {
    // console.log(id);
    try {
      const res = await axios.put(`${TWEET_API_END_POINT_NEW}/like/${id}`, {
        id: user?._id,
      });
      dispatch(getLikeTweet(res));
      dispatch(getRefresh());
      localStorage.setItem("like", JSON.stringify(res));
      toast.success(res.data.massage);
    } catch (error) {
      console.log(error);
    }
  }

  async function handelDeleteTweet(id) {
    // console.log(id)
    try {
      const res = await axios.delete(`${TWEET_API_END_POINT_NEW}/delete/${id}`);
      dispatch(getRefresh());
      toast.success(res.data.massage);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex justify-center w-full sm:w-[60%] border-x border-gray-300 bg-white h-screen overflow-y-scroll">
      <div className="w-full">
        {/* Tabs */}
        <div className="flex items-center justify-around border-b border-gray-300 h-14 font-semibold text-gray-700 sticky top-0 bg-white">
          <p
            className={
              forYou
                ? "cursor-pointer hover:text-blue-500 text-blue-500 font-bold"
                : "cursor-pointer hover:text-blue-500"
            }
            onClick={() => setForYou(true)}
          >
            For You
          </p>
          <p
            className={
              !forYou
                ? "cursor-pointer hover:text-blue-500 text-blue-500 font-bold"
                : "cursor-pointer hover:text-blue-500"
            }
            onClick={() => setForYou(false)}
          >
            Following
          </p>
        </div>

        {/* Post Box */}
        {forYou ? (
          <div>
            <div
              style={{ padding: "2rem" }}
              className="flex p-4 border-b border-gray-300 gap-3"
            >
              <img
                src="/public/dp.jpg"
                alt="profile"
                className="w-15 h-15 rounded-full object-cover"
              />
              <div className="flex flex-col w-full">
                <textarea
                  placeholder="What is happening?"
                  className="outline-none w-full resize-none text-gray-700 p-2"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <div className="flex items-center justify-between mt-2">
                  <RiGalleryFill className="text-blue-500 text-xl cursor-pointer hover:opacity-80" />
                  <button
                    style={{ padding: "0.3rem 1.5rem " }}
                    className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-1 rounded-2xl font-medium"
                    onClick={handelPost}
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>

            {tweets &&
              tweets.map((post) => (
                <div
                  style={{ padding: "2rem" }}
                  key={post._id}
                  className="flex gap-4 p-4 border-b border-gray-300 hover:bg-gray-50 transition"
                >
                  <img
                    src="/public/dp.jpg"
                    alt="user"
                    className="w-15 h-15 rounded-full object-cover mr-3"
                  />
                  <div className="flex flex-col w-full gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <h3 className="font-sm font-bold">
                        {post.userDetails[0].name}
                      </h3>
                      <p className="text-gray-500">
                        @{post.userDetails[0].userName} ·{" "}
                        {new Date(post.updatedAt).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-gray-800 mt-1 break-words">
                      {post.description}
                    </p>
                    <div className="flex justify-between text-gray-500 text-sm mt-3 max-w-xs">
                      <span className="flex items-center gap-1 cursor-pointer hover:text-blue-500">
                        <FaComment /> 0
                      </span>
                      <span
                        onClick={() => handelLike(post._id)}
                        className="flex items-center gap-1 cursor-pointer hover:text-pink-500"
                      >
                        <IoMdHeart size={18} /> {post.like.length}
                      </span>
                      <span className="flex items-center gap-1 cursor-pointer hover:text-green-500">
                        <MdBookmarks /> 0
                      </span>
                      {post.userId == user?._id && (
                        <span
                          onClick={() => handelDeleteTweet(post._id)}
                          className="flex items-center gap-1 cursor-pointer hover:text-green-500"
                        >
                          <HiMiniTrash size={18} /> 0
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div>
            {/* Displayed Posts */}
              {
                TweetFollowing && TweetFollowing.map((post) =>(
                  <div div
                  style={{ padding: "2rem" }}
                  key={post._id}
                  className="flex gap-4 p-4 border-b border-gray-300 hover:bg-gray-50 transition"
                >
                  <img
                    src="/public/dp.jpg"
                    alt="user"
                    className="w-15 h-15 rounded-full object-cover mr-3"
                  />
                  <div className="flex flex-col w-full gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <h3 className="font-sm font-bold">
                        {post.userDetails[0].name}
                      </h3>
                      <p className="text-gray-500">
                        @{post.userDetails[0].userName} ·{" "}
                        {new Date(post.updatedAt).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-gray-800 mt-1 break-words">
                      {post.description}
                    </p>
                    <div className="flex justify-between text-gray-500 text-sm mt-3 max-w-xs">
                      <span className="flex items-center gap-1 cursor-pointer hover:text-blue-500">
                        <FaComment /> 0
                      </span>
                      <span
                        onClick={() => handelLike(post._id)}
                        className="flex items-center gap-1 cursor-pointer hover:text-pink-500"
                      >
                        <IoMdHeart size={18} /> 
                        {post.like.length}
                      </span>
                      <span className="flex items-center gap-1 cursor-pointer hover:text-green-500">
                        <MdBookmarks /> 0
                      </span>
                      
                    </div>
                  </div>
                </div>
                ))
              }
          </div>
        )}
      </div>
    </div>
  );
};

export default Middle;
