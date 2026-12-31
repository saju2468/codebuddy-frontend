import { useSelector } from "react-redux";
import UserCard from "@/components/userCard";

function Home() {
  const feed = useSelector((store) => store.feed);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Discover
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
            Home
          </h1>
        </div>
      </div>

      {feed && feed.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 p-12 text-center">
          <p className="text-base font-medium text-zinc-400">
            No new users found in feed
          </p>
        </div>
      ) : (
        feed?.[0] && <UserCard user={feed[0]} />
      )}
    </div>
  );
}

export default Home;
