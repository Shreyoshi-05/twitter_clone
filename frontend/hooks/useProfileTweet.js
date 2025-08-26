import React, { useEffect } from "react";
import { TWEET_API_END_POINT_NEW } from "../utils/constant";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { getProfileTweet } from "../redux/tweetSlice";

const useProfileTweet = (id) => {
  const {refresh} = useSelector(store => store.tweet);
  const dispatch = useDispatch();

  useEffect(()=>{
    async function handelProfileTweet() {
      try {
        const res = await axios.get(`${TWEET_API_END_POINT_NEW}/userTweet/${id}`);
        dispatch(getProfileTweet(res.data.user));
        localStorage.setItem("profileTwt",JSON.stringify(res.data.user));
      } catch (error) {
        console.log(error);
      }
    }

    handelProfileTweet();
  },[id,refresh])
  
};

export default useProfileTweet;

