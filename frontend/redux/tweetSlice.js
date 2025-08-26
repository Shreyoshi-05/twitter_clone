import { createSlice } from "@reduxjs/toolkit";

const tweetSlice = createSlice({
  name: "tweet",
  initialState: {
    // tweets: JSON.parse(localStorage.getItem("alltweet")) || null,
    tweets: null,
    refresh:false,
    like:[],
    followingTweet:JSON.parse(localStorage.getItem("followingtweet"))||null,
    profileTweet:JSON.parse(localStorage.getItem("profileTwt"))||null,
  },
  reducers: {
    getAllTweets: (state, action) => {
      state.tweets = action.payload;
    },
    getRefresh: (state) => {
      state.refresh = !state.refresh;
    },
    getLikeTweet:(state,action) => {
      state.like = action.payload;
    },
    getOtherUserTweet:(state,action) => {
      state.otheruSerTweet = action.payload;
    },
    getFollowingTweet:(state, action) =>{
      state.followingTweet = action.payload;
    },
    getProfileTweet:(state, action) => {
      state.profileTweet = action.payload;
    }
  },
});

export const { getAllTweets,getRefresh,getLikeTweet ,getOtherUserTweet,getFollowingTweet ,getProfileTweet} = tweetSlice.actions;
export default tweetSlice.reducer;
