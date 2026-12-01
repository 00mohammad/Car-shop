import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { img } from "../assets";
import CarCard from "./CarCard";
import { cars } from "../data/cars";

export default function PopularCars() {
  return (
    <section id="popular" aria-labelledby="popular-title">
      <h2 className="text-top" id="popular-title">
        Choose Your Electric Car Of The Porsche Brand
      </h2>

      <Swiper
        className="cars-swiper"
        modules={[Pagination, A11y]}
        slidesPerView="auto"
        spaceBetween={65}
        slidesOffsetBefore={16}
        slidesOffsetAfter={16}
        grabCursor
        pagination={{ clickable: true }}
        breakpoints={{
          769: { slidesOffsetBefore: 0, slidesOffsetAfter: 0 },
        }}
      >
        {cars.map((car) => (
          <SwiperSlide key={car.id}>
            <CarCard car={car} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="popular-features">
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet={img("popular-features-mobile.png")}
          />
          <img
            className="popular-features__image"
            src={img("popular-features.png")}
            alt="Popular car features"
          />
        </picture>
      </div>
    </section>
  );
}
