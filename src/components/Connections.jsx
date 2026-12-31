import { useEffect } from "react";
import { BASE_URL } from "@/utils/constants";
import axios from "axios";
import { User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "@/utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const res = await axios.get(BASE_URL + "/user/connections", {
          withCredentials: true,
        });
        dispatch(addConnections(res.data.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchConnections();
  }, [dispatch]);

  if (!connections) return null;

  if (connections.length === 0) {
    return (
      <div className="space-y-6">
        <div className="border-b border-zinc-800/80 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Network
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
            Connections
          </h1>
        </div>
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 p-12 text-center">
          <h2 className="text-base font-medium text-zinc-400">
            No connections found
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
            Network
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
            Connections
          </h1>
        </div>
        <span className="rounded-full border border-red-500/30 bg-red-600/15 px-3 py-1 text-xs font-semibold text-red-400">
          {connections.length} total
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {connections.map((connection, index) => {
          const { firstName, lastName, age, gender, about, photoURL } =
            connection;
          return (
            <div
              key={connection._id || index}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 shadow-sm transition hover:border-red-500/40 hover:shadow-[0_10px_30px_-12px_rgba(220,38,38,0.3)]"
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

              <div className="space-y-1.5 p-5">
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
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Connections;
