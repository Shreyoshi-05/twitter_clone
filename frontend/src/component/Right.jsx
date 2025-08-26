import React, { useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { useSelector } from "react-redux";
import useGetOtherUser from "../../hooks/useGetOtherUser";
import { Link } from "react-router-dom";

const Right = () => {
  const { user, otherUser } = useSelector((store) => store.user);
  // console.log(otherUser);

  useGetOtherUser(user._id);

  return (
    <div
      style={{ padding: "1rem" }}
      className="w-[30%] flex flex-col items-center justify-start gap-4"
    >
      <div
        style={{ padding: "0.6rem" }}
        className=" bg-gray-100 w-full flex items-center gap-3 rounded-3xl"
      >
        <FiSearch />
        <input
          type="text"
          placeholder="Search.."
          className="outline-none text-[14px] font-bold"
        />
      </div>
      <div
        style={{ padding: "1rem" }}
        className="flex w-full flex-col gap-4 bg-gray-100 rounded-xl"
      >
        <h1 className="font-bold">Whom to follow</h1>

        <div className="flex flex-col gap-3">
          {otherUser&& otherUser.map((person, idx) => {
            return (
              <div className="flex w-full justify-between" key={idx}>
                <div className="flex items-center gap-2">
                  <img
                    src="/public/dp.jpg"
                    alt="user"
                    className="w-14 h-14 rounded-full object-cover mr-3"
                  />
                  <div>
                    <h1 className="font-bold text-[14px]">{person.name}</h1>
                    <span className="text-[14px]">@{person.userName}</span>
                  </div>
                </div>

                <div className="h-full flex  items-center justify-start ">
                  <Link to={`/profile/${person._id}`}>
                    <button
                      style={{ padding: "0.5rem 1.3rem" }}
                      className="bg-black text-white font-bold text-[12px] rounded-2xl"
                    >
                      Profile
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Right;
