import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/800.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/700.css";
import "./index.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = <BrowserRouter><App /></BrowserRouter>;
root.firstElementChild ? hydrateRoot(root, app) : createRoot(root).render(app);
