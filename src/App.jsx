import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Alert, Box, Snackbar } from "@mui/material";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";

function App() {
  const [toast, setToast] = useState({ open: false, message: "" });

  const handleCloseToast = () => {
    setToast((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
      <Provider store={appStore}>
        <BrowserRouter>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
              bgcolor: "#f4f4ed",
            }}
          >
            <Header />
            <Box component="main" sx={{ flex: 1, p: 3 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/discover" element={<h1>Discover</h1>} />
                <Route path="/community" element={<h1>Community</h1>} />
                <Route path="/how-it-works" element={<h1>How it works</h1>} />
                <Route
                  path="/login"
                  element={
                    <Login
                      onLoginSuccess={() =>
                        setToast({
                          open: true,
                          message: "Successfully logged in!",
                        })
                      }
                    />
                  }
                />
                <Route path="/join" element={<h1>Join the club</h1>} />
                <Route path="/profile" element={<h1>Profile</h1>} />
              </Routes>
            </Box>
            <Footer />

            <Snackbar
              open={toast.open}
              autoHideDuration={3000}
              onClose={handleCloseToast}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <Alert
                onClose={handleCloseToast}
                severity="success"
                variant="filled"
                sx={{ borderRadius: 0 }}
              >
                {toast.message}
              </Alert>
            </Snackbar>
          </Box>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
