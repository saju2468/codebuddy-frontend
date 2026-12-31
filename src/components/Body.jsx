import { Outlet, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { BASE_URL } from "@/utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "@/utils/userSlice";
import { useEffect } from "react";
import axios from "axios";
import { addFeed } from "@/utils/feedSlice";

function Body() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user);
  const feed = useSelector((store) => store.feed);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(BASE_URL + "/profile/view", {
          withCredentials: true,
        });
        dispatch(addUser(res.data));
      } catch (err) {
        if (err.response?.status === 401 || err.status === 401) {
          navigate("/login");
        }
        console.log(err);
      }
    };

    if (!userData) {
      fetchUser();
    }
  }, [dispatch, navigate, userData]);

  useEffect(() => {
    const fetchFeed = async () => {
      if (!userData || feed) return;
      try {
        const res = await axios.get(BASE_URL + "/feed", {
          withCredentials: true,
        });

        dispatch(addFeed(res.data?.data ?? res.data));
        // console.log("feed:", res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchFeed();
  }, [dispatch, feed, userData]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Body;
