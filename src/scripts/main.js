import "../styles/main.css";
import { initNavigation } from "./modules/navigation.js";
import { initCarsSwiper } from "./modules/swiper.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initCarsSwiper();
});