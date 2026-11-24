import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/tailwind.css";
// import App from "./App.tsx";
import RSS from "./pages/RSS.tsx";

createRoot(document.getElementById("root")!).render(<RSS />);
