import { BASE_URL } from "@/utils/constants";
import { addRequest, removeRequest } from "@/utils/requestSlice";
import axios from "axios";
import { User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const reviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequest(_id));
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get(BASE_URL + "/user/requests/received", {
          withCredentials: true,
        });
        console.log(res.data.data);
        dispatch(addRequest(res.data.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchRequests();
  }, [dispatch]);

  if (!requests) return null;

  if (requests.length === 0) {
    return (
      <div className="space-y-6">
        <div className="border-b border-zinc-800/80 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Inbox
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
            Requests
          </h1>
        </div>
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 p-12 text-center">
          <h2 className="text-base font-medium text-zinc-400">
            No requests found
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between border-b border-zinc-800/80 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Inbox
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
            Requests
          </h1>
        </div>
        <span className="rounded-full border border-red-500/30 bg-red-600/15 px-3 py-1 text-xs font-semibold text-red-400">
          {requests.length} pending
        </span>
      </div>

      <div className="connection_requests grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {requests.map((req, index) => {
          const { firstName, lastName, age, gender, about, photoURL } =
            req.senderId || {};

          return (
            <div
              key={req._id || index}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 shadow-sm transition hover:border-red-500/40 hover:shadow-[0_10px_30px_-12px_rgba(220,38,38,0.3)]"
            >
              <div className="photo_wrapper relative flex h-56 w-full items-center justify-center overflow-hidden bg-zinc-900">
                {photoURL ? (
                  <>
                    <img
                      className="h-full w-full object-cover"
                      src={photoURL}
                      alt={firstName || "User"}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-zinc-950/80 to-transparent" />
                  </>
                ) : (
                  <User className="size-12 text-zinc-700" />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-1.5">
                  <div className="wrapper flex items-baseline gap-1.5">
                    <h4 className="text-lg font-semibold tracking-tight text-zinc-50">
                      {firstName}
                    </h4>
                    <h5 className="text-lg font-semibold tracking-tight text-zinc-50">
                      {lastName}
                    </h5>
                  </div>

                  {(age || gender) && (
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                      {age && <span>{age}</span>}
                      {age && gender && <span className="text-zinc-600">•</span>}
                      {gender && <span>{gender}</span>}
                    </div>
                  )}

                  {about && (
                    <p className="pt-1 text-sm leading-relaxed text-zinc-400">
                      {about}
                    </p>
                  )}
                </div>

                <div className="btn_wrapper grid grid-cols-2 gap-3 border-t border-zinc-800/80 pt-4">
                  <button
                    className="rejected cursor-pointer rounded-lg border border-red-500/30 bg-red-950/40 px-4 py-2 text-sm font-medium capitalize text-red-300 transition hover:border-red-500/60 hover:bg-red-900/50 active:scale-[0.99]"
                    onClick={() => reviewRequest("rejected", req._id)}
                  >
                    rejected
                  </button>
                  <button
                    className="accepted cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold capitalize text-white shadow-[0_0_16px_-4px_rgba(220,38,38,0.7)] transition hover:bg-red-500 active:scale-[0.99]"
                    onClick={() => reviewRequest("accepted", req._id)}
                  >
                    accepted
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Requests;
