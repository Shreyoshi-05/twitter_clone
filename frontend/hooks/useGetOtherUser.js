import React, { useEffect } from "react";
import { USER_API_END_POINT } from "../utils/constant";
import axios from "axios";
import { useDispatch } from "react-redux";
import { getOtherUser } from "../redux/userslice";
import { TWEET_API_END_POINT_NEW } from "../utils/constant";
import { USER_API_END_POINT_NEW } from "../utils/constant";
// import { getOtherUserTweet } from "../redux/tweetSlice";

const useGetOtherUser = (id) => {
  const dispatch = useDispatch();

  useEffect(() => {
    async function handelgetresUser() {
      try {
        const res = await axios.get(`${USER_API_END_POINT_NEW}/otheruser/${id}`);
        // dispatch(getOtherUser(res.data.followingTweet));
        dispatch(getOtherUser(res.data.resUser
));
        localStorage.setItem("otheruser",JSON.stringify(res.data.resUser
));
      } catch (error) {
        console.log(error);
      }
    }

    handelgetresUser();
  }, []);
};

export default useGetOtherUser;
