import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Changelog from "./Changelog";

const Page = /^\/changelog(\/|$)/.test(window.location.pathname) ? Changelog : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
