import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Button } from "../../atoms/Button/main";
import { Tags } from "../../atoms/Tag/main";
import { CardHero, HeroContainer, SlideBackground } from "./style";

import phantomBlade from "../../../assets/PhantomBalde0.jpg";
import phantom from "../../../assets/phantomBlade.jpg";

const slides = [phantomBlade, phantom];

export const Hero = () => {
  return (
    <HeroContainer>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        style={{ width: "100%", height: "100%" }}
      >
        {slides.map((img, i) => (
          <SwiperSlide key={i}>
            <SlideBackground $image={img} />
          </SwiperSlide>
        ))}
      </Swiper>

      <CardHero>
        <Tags text="FEATURED PREMIERE" />
        <h2>
          Cyber Shadows:
          <span>Neon Revolt</span>
        </h2>
        <p>
          Infiltrate the mega-corps. Upgrade your neural link. Survive the neon-drenched underworld in this highly anticipated action RPG.
        </p>
        <div className="hero-actions">
          <Button variant="text" label="Pre-Order Now" />
          <Button variant="text" label="Watch Trailer" secondary />
        </div>
      </CardHero>
    </HeroContainer>
  );
};
