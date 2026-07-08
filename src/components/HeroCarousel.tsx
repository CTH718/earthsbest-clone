"use client"

import { Splide, SplideSlide } from "@splidejs/react-splide"
import "@splidejs/react-splide/css"
import Image from "next/image"

const slides = [
  {
    eyebrow: "NEW",
    heading: "Big Kid Snacks",
    body: "Level up your little one's snack game with our newest finger foods for growing appetites.",
    cta: { text: "Shop Now", href: "/products/snacks" },
    image: { src: "/images/hero/hero-big-kid-snacks.jpg", alt: "Big Kid Snacks" },
  },
  {
    eyebrow: "NEW",
    heading: "New Grips on the Block!",
    body: "Introducing our new finger foods with easy-grip ridges — perfectly designed for little hands learning to self-feed.",
    cta: { text: "Shop Finger Foods", href: "/products/finger-foods" },
    image: { src: "/images/hero/hero-big-kid-snacks.jpg", alt: "Finger Foods" },
  },
]

export default function HeroCarousel() {
  return (
    <section className="hero-carousel relative overflow-hidden bg-[rgb(255,238,174)]">
      <style>{`
        .hero-carousel .splide__pagination__page { background: rgba(104,48,40,0.4); }
        .hero-carousel .splide__pagination__page.is-active { background: rgb(104,48,40); opacity: 1; }
        .hero-carousel .splide__arrow { background: rgba(255,255,255,0.85); border-radius: 50%; width: 2.5rem; height: 2.5rem; }
        .hero-carousel .splide__arrow svg { fill: rgb(104,48,40); }
      `}</style>

      <Splide
        options={{
          type: "fade",
          autoplay: true,
          interval: 5000,
          arrows: true,
          pagination: true,
          rewind: true,
          speed: 600,
        }}
      >
        {slides.map((slide, i) => (
          <SplideSlide key={i}>
            <div className="container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-center min-h-[450px] lg:min-h-[580px] py-12 lg:py-8 gap-8">
              {/* Text — left on desktop, stacked on mobile */}
              <div className="lg:w-1/2 text-center lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
                  {slide.eyebrow}
                </p>
                <h1
                  className="text-5xl lg:text-7xl text-[rgb(104,48,40)] mb-6 leading-[1.05] uppercase"
                  style={{ fontFamily: "Food Truck, sans-serif" }}
                >
                  {slide.heading}
                </h1>
                <p className="text-base lg:text-lg text-[rgb(104,48,40)] mb-8 max-w-md mx-auto lg:mx-0">
                  {slide.body}
                </p>
                <a href={slide.cta.href} className="btn -brown">
                  <span>{slide.cta.text}</span>
                </a>
              </div>

              {/* Image — right on desktop, below text on mobile */}
              <div className="lg:w-1/2 flex justify-center">
                <div className="relative w-full max-w-[520px] h-[300px] lg:h-[460px]">
                  <Image
                    src={slide.image.src}
                    alt={slide.image.alt}
                    fill
                    className="object-contain"
                    priority={i === 0}
                  />
                </div>
              </div>
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </section>
  )
}
