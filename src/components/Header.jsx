import { ChevronDown, Code2, LogOut, User } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BASE_URL } from "@/utils/constants";
import axios from "axios";
import { removeUser } from "@/utils/userSlice";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Header() {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
      dispatch(removeUser());
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-red-500/20 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-red-500/30 bg-red-600/15 text-red-500 shadow-[0_0_16px_-4px_rgba(220,38,38,0.6)]">
            <Code2 className="size-4" />
          </span>
          <span>
            Code<span className="text-red-500">Buddy</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1.5">
          {navItems.map((item) => (
            <Button key={item.to} variant="ghost" asChild>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "border border-red-500/30 bg-red-600/15 font-medium text-red-400"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                }
              >
                {item.label}
              </NavLink>
            </Button>
          ))}

          {!user ? (
            <Button
              asChild
              className="ml-2 bg-red-600 text-white shadow-[0_0_20px_-4px_rgba(220,38,38,0.7)] hover:bg-red-500"
            >
              <Link to="/login">Login</Link>
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="ml-2 flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 hover:border-red-500/40 hover:bg-zinc-900"
                >
                  {user?.photoURL ? (
                    <img
                      className="size-7 rounded-full object-cover ring-2 ring-red-500/50"
                      src={user.photoURL}
                      alt={user?.firstName || "User"}
                    />
                  ) : (
                    <span className="flex size-7 items-center justify-center rounded-full bg-red-600/20 text-xs font-semibold text-red-400 ring-1 ring-red-500/40">
                      {user?.firstName?.[0]?.toUpperCase() || (
                        <User className="size-4" />
                      )}
                    </span>
                  )}
                  <span className="text-sm font-medium text-zinc-100">
                    Welcome,{" "}
                    <span className="text-red-400">{user?.firstName}</span>
                  </span>
                  <ChevronDown className="size-4 text-zinc-400" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-48 border-red-500/20 bg-zinc-950/95 backdrop-blur-md"
              >
                <DropdownMenuLabel className="text-zinc-300">
                  {user?.firstName
                    ? `${user.firstName} ${user?.lastName || ""}`.trim()
                    : "My Account"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-zinc-800" />
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link to="/profile">
                    <User />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-zinc-800" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  variant="destructive"
                  className="cursor-pointer"
                >
                  <LogOut />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
