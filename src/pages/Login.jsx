import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Alert,
  Box,
  Button,
  Container,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

function Login({ onLoginSuccess }) {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { emailId, password },
        { withCredentials: true },
      );
      console.log(res.data);

      dispatch(addUser(res.data));

      onLoginSuccess?.();
      navigate("/");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (typeof err.response?.data === "string" ? err.response.data : null) ||
        err.message ||
        "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ py: { xs: 6, md: 9 } }}>
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3.5, sm: 4.5 },
            borderRadius: 0,
            border: "1px solid #111111",
            bgcolor: "#fafaf5",
            boxShadow: "6px 6px 0px #111111",
          }}
        >
          <Typography
            variant="overline"
            sx={{
              fontFamily: "monospace",
              letterSpacing: "0.16em",
              color: "#6b6b65",
            }}
          >
            Member Access
          </Typography>

          <Typography
            component="h1"
            variant="h5"
            fontWeight={700}
            sx={{ mt: 0.5 }}
          >
            Log in
          </Typography>

          <Typography variant="body2" sx={{ mt: 1, mb: 3, color: "#6b6b65" }}>
            Welcome back. Enter your credentials to continue.
          </Typography>

          <Stack component="form" spacing={2.5} onSubmit={handleLogin}>
            {error && (
              <Alert severity="error" sx={{ borderRadius: 0 }}>
                {error}
              </Alert>
            )}

            <TextField
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
            />
            <Button
              type="submit"
              fullWidth
              disableElevation
              disabled={loading}
              sx={{
                bgcolor: "#d6f542",
                color: "#111111",
                border: "1px solid #111111",
                borderRadius: 0,
                textTransform: "none",
                fontWeight: 600,
                py: 1.4,
                "&:hover": { bgcolor: "#c9ea2f" },
              }}
            >
              {loading ? "Logging in..." : "Log in ↗"}
            </Button>
          </Stack>

          <Typography
            variant="body2"
            sx={{
              mt: 3,
              pt: 2.5,
              borderTop: "1px solid rgba(17, 17, 17, 0.12)",
              color: "#6b6b65",
              textAlign: "center",
            }}
          >
            New to CodeBuddy?{" "}
            <Link
              component={RouterLink}
              to="/join"
              color="#111111"
              fontWeight={600}
              underline="always"
            >
              Join the club ↗
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default Login;
