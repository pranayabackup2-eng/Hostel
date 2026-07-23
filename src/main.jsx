import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HostelProvider } from "./HostelContext";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <HostelProvider>
        <App />
      </HostelProvider>
    </BrowserRouter>
  </StrictMode>
);