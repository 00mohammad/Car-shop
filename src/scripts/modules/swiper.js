import Swiper from "swiper";
import { Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export function initCarsSwiper() {
  new Swiper(".cars-swiper", {
    modules: [Pagination, A11y],
    slidesPerView: 1.1,
    spaceBetween: 16,
    grabCursor: true,
    pagination: { el: ".cars-swiper .swiper-pagination", clickable: true },
    breakpoints: {
      640: { slidesPerView: 2, spaceBetween: 20 },
      1024: { slidesPerView: 3, spaceBetween: 20 },
    },
  });
}
