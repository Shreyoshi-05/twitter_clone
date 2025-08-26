import { useEffect } from "react";
import { USER_API_END_POINT } from "../utils/constant";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile } from "../redux/userslice";

const useGetProfile = (id) => {
  const dispatch = useDispatch();

  useEffect(() => {
    async function handelgetresUser() {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/profile/${id}`, {
          withCresentials: true,
        });
        dispatch(getMyProfile(res.data.profile));
        localStorage.setItem("profile", JSON.stringify(res.data.profile));
      } catch (error) {
        console.log(error);
      }
    }

    handelgetresUser();
  }, [id]);
};

export default useGetProfile;
