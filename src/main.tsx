import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Changelog from "./Changelog";

const Page = window.location.pathname.replace(/\/$/, "") === "/changelog" ? Changelog : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
