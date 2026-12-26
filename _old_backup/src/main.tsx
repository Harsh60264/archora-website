
  import { createRoot, hydrateRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

  const root = document.getElementById("root");
  if (!root) throw new Error("Missing #root application element.");

  const canHydrate =
    root.dataset.prerenderedPath === window.location.pathname &&
    window.location.search === "";

  if (canHydrate) {
    hydrateRoot(root, <App />);
  } else {
    createRoot(root).render(<App />);
  }
  