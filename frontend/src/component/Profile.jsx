import React, { useEffect } from "react";
import useGetProfile from "../../hooks/useGetProfile";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT_NEW } from "../../utils/constant";
import toast from "react-hot-toast";
import { followingUpdate } from "../../redux/userslice";
import useProfileTweet from "../../hooks/useProfileTweet";
import { FiMessageCircle } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa6";
import { FaRegBookmark } from "react-icons/fa";

const Profile = () => {
  const { user, profile } = useSelector((store) => store.user);
  const { profileTweet } = useSelector((store) => store.tweet);
  const { id } = useParams();
  // console.log(followingTweet);
  // useGetOtherUser(user?._id);
  useGetProfile(id);
  useProfileTweet(id);
  const dispatch = useDispatch();

  console.log(profileTweet);

  async function handelFollow() {
    try {
      const res = await axios.post(
        `${USER_API_END_POINT_NEW}/follow/${user._id}`,
        { id: profile._id }
      );
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
    }
  }

  async function handelUnfollow() {
    try {
      const res = await axios.post(
        `${USER_API_END_POINT_NEW}/unfollow/${user._id}`,
        { id: profile._id }
      );
      dispatch(followingUpdate(id));
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
    }
  }

  // const posts = [
  //   {
  //     id: 1,
  //     name: "Shreyasshi",
  //     username: "@shreyasshu",
  //     time: "1m",
  //     content: "Hello developers, let's connect and grow together 🚀",
  //     img: "/public/dp.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "John Doe",
  //     username: "@john",
  //     time: "5m",
  //     content: "Just finished my new React project! 💻🔥",
  //     img: "/public/dp.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "John Doe",
  //     username: "@john",
  //     time: "5m",
  //     content: "Just finished my new React project! 💻🔥",
  //     img: "/public/dp.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "John Doe",
  //     username: "@john",
  //     time: "5m",
  //     content:
  //       "Just finished my new Reacthhhhhhhhhhhhhhhhhhhhhhhhhhhheyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyhhhhh project! 💻🔥",
  //     img: "/public/dp.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "John Doe",
  //     username: "@john",
  //     time: "5m",
  //     content: "Just finished my new React project! 💻🔥",
  //     img: "/public/dp.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "John Doe",
  //     username: "@john",
  //     time: "5m",
  //     content: "Just finished my new React project! 💻🔥",
  //     img: "/public/dp.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "John Doe",
  //     username: "@john",
  //     time: "5m",
  //     content: "Just finished my new React project! 💻🔥",
  //     img: "/public/dp.jpg",
  //   },
  // ];

  return (
    <div className="w-[70%] flex flex-col gap-7 h-screen overflow-scroll scrollbar-hide">
      <div>
        <div
          style={{ padding: "0.5rem 0.1rem" }}
          className="flex items-center gap-6"
        >
          <Link to="/">
            <FaArrowLeftLong />
          </Link>

          <div>
            <h1 className="font-bold">{profile.name}</h1>
            <span className="text-[14px] text-gray-500">18 post</span>
          </div>
        </div>
        {/* Cover Image */}
        <div className="relative">
          <img
            src="/public/ci2.jpg"
            alt=""
            className="h-64 object-cover w-full"
          />

          {/* Profile Picture Overlapping */}
          <img
            src="/public/dp.jpg"
            alt=""
            className="absolute -bottom-16 left-6 w-35 h-35 object-cover rounded-full border-4 border-white"
          />
        </div>

        {/* Yellow Background Section */}
        <div
          style={{ marginTop: "4rem" }}
          className="flex items-center justify-center mt-40"
        >
          <div className="w-[90%] flex items-center justify-between p-4 rounded-lg">
            <div>
              <h1 className="font-bold text-[1.4rem]">{profile.name}</h1>
              <span className="text-[12px] text-gray-500">
                @{profile.userName}
              </span>
            </div>

            {
              profile._id == user._id ? (
                <button
                  style={{ padding: "0.3rem 2rem" }}
                  className="border border-gray-400 rounded-full hover:bg-gray-100"
                >
                  Edit Profile
                </button>
              ) : user.following.some((twt) => twt._id == profile._id) ? (
                <button
                  style={{ padding: "0.4rem 1.5rem" }}
                  className="border bg-black font-semibold text-white rounded-4xl"
                  onClick={handelUnfollow}
                >
                  Following
                </button>
              ) : (
                <button
                  style={{ padding: "0.4rem 1.5rem" }}
                  className="border bg-black font-semibold text-white rounded-4xl"
                  onClick={handelFollow}
                >
                  Follow
                </button>
              )
              // (
              //   <button
              //     style={{ padding: "0.3rem 2rem" }}
              //     className="border bg-black text-white rounded-full "
              //   >
              //     {user.following.some((twt)=>twt._id == id) ? "Following" : "Follow"}
              //   </button>
              // )
            }
          </div>
        </div>

        <div
          style={{ marginTop: "1rem" }}
          className="flex items-center justify-center"
        >
          <div className="w-[96%]">
            <p>
              🚀 Frontend Developer | React.js & MERN Stack 🌙 Moon child
              wandering between worlds 🎸 Guitar strings & painted dreams 🎨
              Painting stories in colors & chords ✈ Collecting places, people &
              poetry
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-b border-gray-300 w-full">
        {profileTweet &&
          profileTweet.map((tt) => {
            return (
              <div
              key={tt._id}
                style={{ padding: "1rem" }}
                className="flex gap-4 border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <img
                  src="/public/dp.jpg"
                  alt="profile"
                  className="w-15 h-15 rounded-full object-cover"
                />

                <div className="flex flex-col gap-4 w-[90%]">
                  <div className="flex items-center gap-3">
                    <h2 className="font-bold text-gray-600">{tt.userDetails[0].name}</h2>
                    <span>@{tt.userDetails[0].userName}</span>
                  </div>

                  <p>{tt.description}</p>

                  <div className="flex items-center justify-around  w-[100%]">
                    <span className="flex items-center gap-1">
                      <FiMessageCircle />0
                    </span>
                    <span className="flex items-center gap-1">
                      <FaRegHeart />{tt.like.length}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaRegBookmark />0
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Profile;
