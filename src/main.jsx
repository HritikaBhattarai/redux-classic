
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import App from "./App.jsx";
import store from "./redux/store";

import "./index.css";

// Provider makes the Redux store available to React components
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* to pass the Redux store to the React application using the Provider component */}
    <Provider store={store}> 
      <App />
    </Provider>
  </StrictMode>
);
