import React, { useEffect } from "react";
import { TWEET_API_END_POINT_NEW } from "../utils/constant";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { getAllTweets } from "../redux/tweetSlice";

const useGetMyTweets = (id) => {
  // const {tweet} = useSelector(store => store.tweet);
  const {refresh} = useSelector(store => store.tweet);
  const dispatch = useDispatch();

  useEffect(() => {
    async function handelgetOtherUser(){
      try {
        const res = await axios.get(`${TWEET_API_END_POINT_NEW}/getalltweet/${id}`);
        dispatch(getAllTweets(res.data.tweetss));
        localStorage.setItem("getallTweet",JSON.stringify(res.data.tweetss))
      } catch (error) {
        console.log(error);
      }
    }

    handelgetOtherUser();
  }, [refresh]);
};

export default useGetMyTweets;