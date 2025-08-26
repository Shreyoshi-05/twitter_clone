import { configureStore } from "@reduxjs/toolkit";
import userslice from "./userslice";
import tweetSlice from "./tweetSlice";

const store = configureStore({
  reducer: {
    user: userslice,
    tweet: tweetSlice,
  },
});
export default store;
