import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import TopPickUpItem from "./TopPickUpItem";

const TopPickUp = () => {
  return (
    <section className="my-14 md:mt-20 md:mb-[104px]">
      <div className="px-4 md:px-7">
        <div className="max-w-[1040px] mx-auto">
          <div className="flex items-center justify-center md:justify-start">
            <svg className="block w-5 h-5 mr-1 fill-primary md:w-6 md:h-6">
              <use xlinkHref="/symbol-defs.svg#icon-egg"></use>
            </svg>
            <p className="text-primary text-sm font-candal tracking-[0.06em] md:text-lg md:tracking-[0.06em]">
              Pick Up
            </p>
          </div>
          <h3 className="mb-4 text-center text-2xl font-black leading-normal md:mb-6 md:text-left md:text-[32px] md:leading-normal">
            ピックアップ求人
          </h3>
        </div>
      </div>
      <div id="pickupSlider">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={50}
          slidesPerView={3.6}
          centeredSlides={true}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <TopPickUpItem></TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem></TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem></TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem></TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem></TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem></TopPickUpItem>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default TopPickUp;
