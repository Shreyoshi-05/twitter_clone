import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllTweets } from "../redux/userslice";

const useGetAllTweet = (id) => {
  const dispatch = useDispatch();

  useEffect(() => {
    async function getTweets() {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/v1/tweet/getalltweet/${id}`
        );
        dispatch(getAllTweets(res.data.tweetss));
        localStorage.setItem("alltweet", JSON.stringify(res.data.tweetss));
      } catch (error) {
        console.log(error);
      }
    }
    getTweets();
  }, [id]);
};

export default useGetAllTweet;
