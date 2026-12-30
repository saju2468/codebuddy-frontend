import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../utils/userSlice.jsx";
import feedReducer from "../utils/feedSlice.jsx";
import connectionReducer from "../utils/connectionSlice.jsx";

const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer,
  },
});

export default appStore;
