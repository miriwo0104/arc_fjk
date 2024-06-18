import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const KeyVisual = () => {
  return (
    <section className="relative flex items-end justify-center h-[440px] mt-[-88px] overflow-hidden md:item-center md:h-[520px] md:mt-[-112px] md:px-7">
      <div id="keyvusyakSlider" className="absolute inset-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          speed={1500}
          autoplay={{ delay: 5500 }}
          loop={true}
          spaceBetween={0}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-1_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-1_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-2_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-2_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-3_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-3_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-4_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-4_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-5_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-5_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-6_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-6_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
          <SwiperSlide>
            <figure>
              <img
                src="/top/keyvisual/keyvisual-7_sp.webp"
                alt=""
                className="md:hidden"
              />
              <img
                src="/top/keyvisual/keyvisual-7_pc.webp"
                alt=""
                className="hidden md:block"
              />
            </figure>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="relative text-white">
        <h2>キービジュアル</h2>
      </div>
    </section>
  );
};

export default KeyVisual;
