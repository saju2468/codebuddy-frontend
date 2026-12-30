import { useSelector } from "react-redux";
import UserCard from "@/components/userCard";

function Home() {
  const feed = useSelector((store) => store.feed);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Home</h1>
      {feed?.data?.[0] && <UserCard user={feed.data[4]} />}
    </div>
  );
}

export default Home;
