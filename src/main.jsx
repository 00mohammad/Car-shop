import { createRoot } from "react-dom/client";
import "./scripts/main.js";
import PopularCars from "./components/PopularCars.jsx";

createRoot(document.getElementById("popular-root")).render(<PopularCars />);
