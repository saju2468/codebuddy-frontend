import { useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SquarePen, User } from "lucide-react";
import { Link } from "react-router-dom";

function Profile() {
  const user = useSelector((store) => store.user);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Account
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
            Profile
          </h1>
        </div>
        <Link
          to="edit-profile"
          className="edit_profile inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-600/15 px-4 py-2 text-sm font-medium text-red-400 shadow-xs transition hover:border-red-500/60 hover:bg-red-600/25 hover:text-red-300"
        >
          <SquarePen className="size-4" />
          <span>Edit Profile</span>
        </Link>
      </div>

      {user && (
        <Card className="overflow-hidden rounded-2xl border-red-500/25 bg-zinc-950/90 shadow-[0_0_40px_-15px_rgba(220,38,38,0.3)]">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-900 ring-2 ring-red-500/50">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.firstName || "User"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="size-7 text-zinc-500" />
              )}
            </div>
            <div className="space-y-1">
              <CardTitle className="text-xl font-semibold tracking-tight text-zinc-50">
                {`${user.firstName || ""} ${user.lastName || ""}`.trim() ||
                  "User"}
              </CardTitle>
              {user.emailId && (
                <p className="text-sm text-zinc-400">{user.emailId}</p>
              )}
            </div>
          </CardHeader>

          {(user.age || user.gender || user.about) && (
            <CardContent className="space-y-3 border-t border-zinc-800/80 pt-4">
              {(user.age || user.gender) && (
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                  {user.age && <span>Age: {user.age}</span>}
                  {user.age && user.gender && (
                    <span className="text-zinc-600">•</span>
                  )}
                  {user.gender && <span>{user.gender}</span>}
                </div>
              )}
              {user.about && (
                <p className="text-sm leading-relaxed text-zinc-300">
                  {user.about}
                </p>
              )}
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}

export default Profile;
