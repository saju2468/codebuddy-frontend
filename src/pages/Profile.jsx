import { useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SquarePen } from "lucide-react";
import { Link } from "react-router-dom";

function Profile() {
  const user = useSelector((store) => store.user);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
      <div className="edit_profile flex items-center gap-1 justify-end">
        <Link to={"edit-profile"} className="flex items-center gap-1 justify-end">
          <SquarePen /> <span className="font-normal text-md text-black">Edit Profile</span>
        </Link>
      </div>
      {user && (
        <Card className="max-w-md">
          <CardHeader className="flex flex-row items-center gap-4">
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt={user.firstName || "User"}
                className="size-12 rounded-full object-cover"
              />
            )}
            <CardTitle className="text-xl">
              {`${user.firstName || ""} ${user.lastName || ""}`.trim() || "User"}
            </CardTitle>
          </CardHeader>
          {user.emailId && (
            <CardContent className="text-sm text-muted-foreground">{user.emailId}</CardContent>
          )}
        </Card>
      )}
    </div>
  );
}

export default Profile;
