import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/variables.css";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/buttons.css";
import "./styles/filters.css";
import "./styles/tickets.css";
import "./styles/status.css";
import "./styles/modal.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
