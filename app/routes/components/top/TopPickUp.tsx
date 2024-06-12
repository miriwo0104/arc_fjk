import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

const TopPickUp = () => {
  return (
    <section className="my-1 px-4 py-20 bg-gray-200 md:px-7">
      <div className="max-w-[1040px] mx-auto">
        <h3>ピックアップ求人</h3>
        <div id="pickupSlider">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={50}
            slidesPerView={3}
            onSlideChange={() => console.log("slide change")}
            onSwiper={(swiper) => console.log(swiper)}
          >
            <SwiperSlide>Slide 1</SwiperSlide>
            <SwiperSlide>Slide 2</SwiperSlide>
            <SwiperSlide>Slide 3</SwiperSlide>
            <SwiperSlide>Slide 4</SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default TopPickUp;
