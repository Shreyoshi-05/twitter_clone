import React, { useState } from "react";
import { IoLogoTwitter } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { USER_API_END_POINT } from "../../utils/constant";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getUser } from "../../redux/userslice";

const Login = () => {
  const [isLogin, setIslogin] = useState(true);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handeLogin(e) {
    e.preventDefault();
    setIslogin(!isLogin);
  }

  async function submitHandler(e) {
    console.log("jj")
    e.preventDefault();
    console.log(name, username, email, password);

    if (isLogin) {
      //login
      try {
        const res = await axios.post(
          `${USER_API_END_POINT}/login`,
          { email, password },
          { withCredentials: true }
        );
        console.log(res);
        dispatch(getUser(res?.data?.user));
        localStorage.setItem("user", JSON.stringify(res?.data?.user));

        if (res.data.success) {
          toast.success(res.data.massage);
          navigate("/");
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      //sign up
      try {
        const res = await axios.post(
          `${USER_API_END_POINT}/register`,
          { name, userName: username, email, password },
          { withCredentials: true }
        );
        console.log(res);
        if (res.data.success) {
          toast.success(res.data.massage);
          setIslogin(true);
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="flex items-center md:w-[60%] justify-center md:justify-between">
        <div className="hidden md:block">
          <IoLogoTwitter className="hidden md:block w-85 text-[49rem] text-blue-900 bg-white" />
        </div>

        <div className="flex flex-col gap-6">
          <FaXTwitter className="text-5xl md:hidden" />
          <div>
            <h1 className="text-5xl font-bold">Happaning Now</h1>
          </div>
          <h1 className="text-3xl font-bold">
            {isLogin ? "Log in" : "Sign In"}
          </h1>
          <form className="flex flex-col gap-4" onSubmit={submitHandler}>
            {!isLogin && (
              <>
                <input
                  type="text"
                  placeholder="name.."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-gray-300 px-3 py-1.5 rounded-3xl outline-blue-300 h-10 pl-4"
                />
                <input
                  type="text"
                  placeholder="username.."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border border-gray-300 px-3 py-1.5 rounded-3xl outline-blue-300 h-10 pl-4"
                />
              </>
            )}
            <input
              type="email"
              placeholder="email.."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 px-3 py-1.5 rounded-3xl outline-blue-300 h-10 pl-4"
            />
            <input
              type="password"
              placeholder="password.."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className=" pl-4 border border-gray-300 px-3 py-1.5 rounded-3xl outline-blue-300 h-10"
            />
            <button className=" pl-4 border border-gray-300 px-3 py-1.5 rounded-3xl h-12 bg-blue-500 text-white cursor-pointer">
              {isLogin ? "Log in" : "Sign In"}
            </button>
            <p>
              {isLogin ? "New to this app ?" : "Already have an account ?"}{" "}
              <span
                className="text-blue-500 font-bold cursor-pointer"
                onClick={handeLogin}
              >
                {isLogin ? "Register" : "Login"}
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
