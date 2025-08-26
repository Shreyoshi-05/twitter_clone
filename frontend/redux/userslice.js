import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: JSON.parse(localStorage.getItem("user")) || null,
    // resusers: JSON.parse(localStorage.getItem("user")) || null,
    otherUser: JSON.parse(localStorage.getItem("otheruser")) || null,
    profile: JSON.parse(localStorage.getItem("user")) || null,
  },
  reducers: {
    getUser: (state, action) => {
      state.user = action.payload;
    },
    getOtherUser: (state, action) => {
      state.otherUser = action.payload;
    },
    getMyProfile: (state, action) => {
      state.profile = action.payload;
    },
    followingUpdate:(state, action) =>{
      // if(state.user.following.includes(action.payload)){
      //   state.user.following = state.user.following.filter((itemid) => itemid != action.payload);
      // }else{
      //   state.user.following.push(action.payload);
      // }
    }
  },
});
export const { getUser, getOtherUser, getMyProfile ,followingUpdate} = userSlice.actions;
export default userSlice.reducer;
