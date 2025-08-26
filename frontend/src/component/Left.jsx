import React from "react";
import {
  FaHome,
  FaBell,
  FaGlobe,
  FaEnvelope,
  FaListAlt,
  FaUser,
  FaEllipsisH,
  FaRocket,
  FaStar,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Left = () => {
  const sidebarItems = [
    { icon: <FaHome />, name: "Home" },
    { icon: <FaGlobe />, name: "Explore" },
    { icon: <FaBell />, name: "Notification" },
    { icon: <FaEnvelope />, name: "Message" },
    { icon: <FaListAlt />, name: "Lists" },
    { icon: <FaStar />, name: "Premium" },
    { icon: <FaUser />, name: "Profile" },
    { icon: <FaEllipsisH />, name: "More" },
  ];
  const { user } = useSelector((store) => store.user);
  // console.log(user)

  return (
    <div className="w-[25%] p-5 flex flex-col items-start h-screen">
      <div className="flex p-5 w-[70%] flex-col gap-6">
        <div className="mb-4">
          <FaXTwitter size={47} />
        </div>

        <div className="flex flex-col gap-5 w-[80%] pl-6">
          {sidebarItems.map((item, idx) => (
            <Link
              key={item.name}
              to={
                item.name == "Home"
                  ? `/`
                  : item.name == "Profile"
                  ? `/${item.name.toLowerCase()}/${user._id}`
                  : `/${item.name.toLowerCase()}`
              }
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-100"
            >
              <span className="text-md">{item.icon}</span>
              <span className="text-md font-medium">{item.name}</span>
            </Link>
          ))}
        </div>

        <div>
          <button className="bg-blue-400 text-white w-full h-9 rounded-2xl">
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default Left;
