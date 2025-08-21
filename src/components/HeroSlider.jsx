'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';

export default function HeroSlider() {
  const slides = [
    {
      image: 'https://i.ibb.co.com/yB5drG19/Black-White-Minimalist-New-Arrival-Link-In-Bio-On-Facebook-Cover.png',
      headline: 'Elevate Your Style',
      subtext: 'Discover premium menswear curated for modern living.',
    },
    {
      image: 'https://i.ibb.co.com/DDLSwMp4/Beige-Black-Modern-Professional-Fashion-Photographer-s-Facebook-Cover.png',
      headline: 'Bold. Refined. You.',
      subtext: 'From streetwear to tailored classics—only at Store 71.',
    },
    {
      image: 'https://i.ibb.co.com/vv3Rkf7m/Grey-Red-Photocentric-Simple-Fashion-Men-Promotion-Banner.png',
      headline: 'New Arrivals',
      subtext: 'Fresh drops every week. Stay ahead of the curve.',
    },
  ];

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000 }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-screen">
              {/* Background Image */}
              <Image
                src={slide.image}
                alt={slide.headline}
                fill
                priority
                className="object-cover"
              />

              {/* Dark Overlay Mask */}
              <div className="absolute inset-0 bg-black opacity-60 z-10" />

              {/* Text Content */}
              <div className="absolute top-1/2 left-6 md:left-12 transform -translate-y-1/2 z-20 max-w-[90%] md:max-w-xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight text-white drop-shadow-xl">
                  {slide.headline}
                </h1>
                <p className="text-base sm:text-lg md:text-xl mb-6 text-gray-100 drop-shadow-md">
                  {slide.subtext}
                </p>
                <button className="px-5 py-2 sm:px-6 sm:py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition duration-300">
                  Shop Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
