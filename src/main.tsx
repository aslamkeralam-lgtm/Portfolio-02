import { hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./app/App.tsx";
import "./styles/index.css";

const root = document.getElementById("root")!;

hydrateRoot(
  root,
  <HelmetProvider>
    <App />
  </HelmetProvider>,
);
