import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "@/utils/userSlice";
import { Navigate, useNavigate } from "react-router-dom";
import { BASE_URL } from "@/utils/constants";

function Login() {
  const [email, setEmail] = useState("ammu@gmail.com");
  const [password, setPassword] = useState("Ammu@123");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        BASE_URL + "/login",
        {
          emailId: email,
          password,
        },
        { withCredentials: true }
      );
      console.log("login success:", response.data);
      dispatch(addUser(response.data));
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data || "something went wrong !!");
    }
  };

  return (
    <div className="flex justify-center py-12">
      <Card className="w-full max-w-sm border-red-500/25 bg-zinc-950/90 shadow-[0_0_45px_-15px_rgba(220,38,38,0.4)]">
        <CardHeader className="border-b border-zinc-800/80 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Member Access
          </p>
          <CardTitle className="text-2xl font-bold tracking-tight text-zinc-50">
            <h1>Login</h1>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5">
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-zinc-800 bg-zinc-900/80 text-zinc-100 placeholder:text-zinc-500 focus-visible:border-red-500 focus-visible:ring-red-500/30"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-300">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="border-zinc-800 bg-zinc-900/80 text-zinc-100 placeholder:text-zinc-500 focus-visible:border-red-500 focus-visible:ring-red-500/30"
              />
              {error && (
                <p className="rounded-lg border border-red-500/30 bg-red-950/50 px-3 py-2 text-xs text-red-300">
                  {error}
                </p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full cursor-pointer bg-red-600 font-semibold text-white shadow-[0_0_24px_-6px_rgba(220,38,38,0.8)] transition hover:bg-red-500"
            >
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
