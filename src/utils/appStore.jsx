import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../utils/userSlice.jsx";
import feedReducer from "../utils/feedSlice.jsx";
import connectionReducer from "../utils/connectionSlice.jsx";
import requestReducer from "../utils/requestSlice.jsx";

const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer,
    requests: requestReducer,
  },
});

export default appStore;
