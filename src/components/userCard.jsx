import axios from "axios";
import { BASE_URL } from "@/utils/constants";
import { removeFeedFromUser } from "@/utils/feedSlice";
import { User } from "lucide-react";
import { useDispatch } from "react-redux";

const UserCard = ({ user }) => {
  const dispatch = useDispatch();

  if (!user) return null;
  const { _id, firstName, lastName, age, gender, photoURL, about } = user;
  const fullName = `${firstName || ""} ${lastName || ""}`.trim() || "Your Name";

  const handleSendRequest = async (send, userId) => {
    try {
      await axios.post(
        BASE_URL + "/request/send/" + send + "/" + userId,
        {},
        {
          withCredentials: true,
        }
      );

      dispatch(removeFeedFromUser(userId));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="feed_card mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-red-500/25 bg-zinc-950 shadow-[0_14px_45px_-14px_rgba(220,38,38,0.35)] transition hover:border-red-500/45 hover:shadow-[0_18px_50px_-12px_rgba(220,38,38,0.45)]">
      <div className="feed_image relative flex h-80 w-full items-center justify-center overflow-hidden bg-zinc-900">
        {photoURL ? (
          <>
            <img
              src={photoURL}
              alt={firstName || "Profile"}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          </>
        ) : (
          <User className="size-16 text-zinc-700" />
        )}
      </div>

      <div className="feed_content space-y-3 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="flex items-baseline gap-2 text-xl font-bold tracking-tight text-zinc-50">
            {fullName} <span className="text-base font-normal text-zinc-400">{age}</span>
          </h2>
          {gender && (
            <h3 className="rounded-full border border-red-500/30 bg-red-600/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-red-400">
              {gender}
            </h3>
          )}
        </div>

        <p className="text-sm leading-relaxed text-zinc-400">{about}</p>

        <div className="skills pt-1">
          <ul className="flex flex-wrap gap-2">
            <li className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
              react
            </li>
            <li className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
              nextjs
            </li>
            <li className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
              redux
            </li>
          </ul>
        </div>

        <div className="button_wrapper mt-4 flex items-center justify-center gap-6 border-t border-zinc-800/80 pt-4">
          <button
            className="ignore flex size-12 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-lg shadow-sm transition hover:scale-105 hover:border-red-500/50 hover:bg-red-950/60 active:scale-95"
            onClick={() => handleSendRequest("ignored", _id)}
          >
            ❌
          </button>
          <button
            className="like flex size-12 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-600/20 text-lg shadow-[0_0_20px_-6px_rgba(220,38,38,0.8)] transition hover:scale-105 hover:border-red-500 hover:bg-red-600/35 active:scale-95"
            onClick={() => handleSendRequest("interested", _id)}
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
