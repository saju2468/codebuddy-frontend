import { ChevronDown, Code2, LogOut, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Header() {
  const user = useSelector((store) => store.user);

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <Code2 className="size-5" />
          <span>CodeBuddy</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Button key={item.to} variant="ghost" asChild>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? "bg-muted font-medium" : "text-muted-foreground"
                }
              >
                {item.label}
              </NavLink>
            </Button>
          ))}

          <Button asChild className="ml-2">
            <Link to="/login">Login</Link>
          </Button>

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="ml-2 flex items-center gap-2 px-2"
                >
                  {user?.photoURL ? (
                    <img
                      className="size-8 rounded-full object-cover"
                      src={user.photoURL}
                      alt={user?.firstName || "User"}
                    />
                  ) : (
                    <span className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-medium">
                      {user?.firstName?.[0]?.toUpperCase() || (
                        <User className="size-4" />
                      )}
                    </span>
                  )}
                  <span className="text-sm font-medium">
                    Welcome, {user?.firstName}
                  </span>
                  <ChevronDown className="size-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>
                  {user?.firstName
                    ? `${user.firstName} ${user?.lastName || ""}`.trim()
                    : "My Account"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <User />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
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
