import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

/**
 * Create a new QueryClient instance
 * This client will be used to manage server state in the application.
 * It provides methods to fetch, cache, and update data from the server.
 * The QueryClientProvider component will make this client available to all components in the app.
 * */
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastContainer/>
      <App />
    </QueryClientProvider>
  </StrictMode>
);
