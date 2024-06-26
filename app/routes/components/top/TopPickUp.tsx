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
          <div className="flex items-center ">
            <svg className="block w-5 h-5 mr-1 fill-primary md:w-6 md:h-6">
              <use xlinkHref="/symbol-defs.svg#icon-egg"></use>
            </svg>
            <p className="text-primary text-sm font-candal tracking-[0.06em] md:text-lg md:tracking-[0.06em]">
              Pick Up
            </p>
          </div>
          <h3 className="mb-3 text-2xl font-black leading-normal md:text-left md:text-[32px] md:leading-normal">
            ピックアップ求人
          </h3>
        </div>
      </div>
      <div id="pickupSlider">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            320: {
              slidesPerView: 1.3,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 2.3,
              spaceBetween: 16,
              initialSlide: 1,
            },
            1040: {
              slidesPerView: 3.3,
              spaceBetween: 24,
              initialSlide: 1,
            },
            1440: {
              slidesPerView: 4,
              spaceBetween: 24,
              initialSlide: 1,
            },
          }}
          centeredSlides={true}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <TopPickUpItem
              linkUrl="#"
              company="株式会社サンプル屋"
              title="【急募！経験者優遇】人気のラーメン店"
              payment="24.5万〜40.0万"
              location="東京都世田谷区"
              holiday="月9回公休（2月のみ8回）　有給年間〇〇日テキストテキストテキストテキスト"
            >
              <li>店長候補</li>
              <li>ラーメン / つけ麺</li>
            </TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem
              linkUrl="#"
              company="株式会社サンプル屋"
              title="【急募！経験者優遇】人気のラーメン店で店長候補を募集テキストテキスト"
              payment="24.5万〜40.00000000000万"
              location="東京都世田谷区"
              holiday="月9回公休（2月のみ8回）　有給年間〇〇日テキストテキストテキストテキスト"
            >
              <li>店長候補</li>
              <li>ラーメン / つけ麺</li>
            </TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem
              linkUrl="#"
              company="株式会社サンプル屋"
              title="【急募！経験者優遇】人気のラーメン店で店長候補を募集テキストテキスト"
              payment="24.5万〜40.0万"
              location="東京都世田谷区"
              holiday="月9回公休（2月のみ8回）　有給年間〇〇日テキストテキストテキストテキスト"
            >
              <li>店長候補</li>
              <li>ラーメン / つけ麺</li>
            </TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem
              linkUrl="#"
              company="株式会社サンプル屋"
              title="【急募！経験者優遇】人気のラーメン店で店長候補を募集テキストテキスト"
              payment="24.5万〜40.0万"
              location="東京都世田谷区"
              holiday="月9回公休（2月のみ8回）　有給年間〇〇日テキストテキストテキストテキスト"
            >
              <li>店長候補</li>
              <li>ラーメン / つけ麺</li>
            </TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem
              linkUrl="#"
              company="株式会社サンプル屋"
              title="【急募！経験者優遇】人気のラーメン店で店長候補を募集テキストテキスト"
              payment="24.5万〜40.0万"
              location="東京都世田谷区"
              holiday="月9回公休（2月のみ8回）　有給年間〇〇日テキストテキストテキストテキスト"
            >
              <li>店長候補</li>
              <li>ラーメン / つけ麺</li>
            </TopPickUpItem>
          </SwiperSlide>
          <SwiperSlide>
            <TopPickUpItem
              linkUrl="#"
              company="株式会社サンプル屋"
              title="【急募！経験者優遇】人気のラーメン店で店長候補を募集テキストテキスト"
              payment="24.5万〜40.0万"
              location="東京都世田谷区"
              holiday="月9回公休（2月のみ8回）　有給年間〇〇日テキストテキストテキストテキスト"
            >
              <li>店長候補</li>
              <li>ラーメン / つけ麺</li>
            </TopPickUpItem>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default TopPickUp;
