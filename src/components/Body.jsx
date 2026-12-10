import { Outlet, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { BASE_URL } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "@/utils/userSlice";
import { useEffect } from "react";
import axios from "axios";

function Body() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(BASE_URL + "/profile/view", {
          withCredentials: true,
        });
        dispatch(addUser(res.data));
      } catch (err) {
        if (err.status === 401) {
          navigate("/login");
        }
        console.log(err);
      }
    };

    if (!userData) {
      fetchUser();
    }
  }, [dispatch, navigate, userData]);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl p-6">
        <Outlet />
      </main>
    </>
  );
}

export default Body;
