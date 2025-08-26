import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { TWEET_API_END_POINT_NEW } from '../utils/constant'
import axios from 'axios'
import { getFollowingTweet } from '../redux/tweetSlice'

const useGetFollowingTweet = (id) => {
  const dispatch = useDispatch();
  const { refresh } = useSelector(store => store.tweet)

  useEffect(()=>{
    async function handelFollowingTweet(){
      try {
        const res = await axios.get(`${TWEET_API_END_POINT_NEW}/followingtweet/${id}`);
        dispatch(getFollowingTweet(res.data.followingTweet));
        localStorage.setItem("followingtweet",JSON.stringify(res.data.followingTweet));
      } catch (error) {
        console.log(error);
      }
    }

    handelFollowingTweet();
  },[refresh])
}

export default useGetFollowingTweet