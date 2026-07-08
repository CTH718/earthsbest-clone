"use client"

import { Splide, SplideSlide } from "@splidejs/react-splide"
import "@splidejs/react-splide/css"
import Image from "next/image"
import { StarIcon, WaveSeparator } from "@/components/icons"

interface Product {
  name: string
  href: string
  image: string
  subtitle?: string
  rating: number
}

const products: Product[] = [
  {
    name: "Apple Peach Oatmeal",
    href: "/products/apple-peach-oatmeal",
    image: "/images/products/apple-peach-oatmeal.jpg",
    subtitle: "Apple & Peach",
    rating: 5,
  },
  {
    name: "Apple Raisin Oatmeal",
    href: "/products/apple-raisin-oatmeal",
    image: "/images/products/apple-raisin-oatmeal.jpg",
    subtitle: "Apple & Raisin",
    rating: 5,
  },
  {
    name: "Apple Sweet Potato",
    href: "/products/apple-sweet-potato",
    image: "/images/products/apple-sweet-potato.jpg",
    subtitle: "Apple & Sweet Potato",
    rating: 5,
  },
  {
    name: "Apple Peach Oatmeal",
    href: "/products/apple-peach-oatmeal",
    image: "/images/products/apple-peach-oatmeal.jpg",
    subtitle: "Apple & Peach",
    rating: 4,
  },
  {
    name: "Apple Raisin Oatmeal",
    href: "/products/apple-raisin-oatmeal",
    image: "/images/products/apple-raisin-oatmeal.jpg",
    subtitle: "Apple & Raisin",
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon
          key={i}
          filled={i <= rating}
          className="w-4 h-4 text-[rgb(245,199,25)]"
        />
      ))}
    </div>
  )
}

export default function ProductCarousel() {
  return (
    <>
      {/* Wave separator: peach background above, cream background below */}
      <div className="text-[rgb(253,246,241)] bg-[rgb(252,236,227)] overflow-hidden">
        <WaveSeparator className="w-full block" />
      </div>

      <section className="bg-[rgb(253,246,241)] py-12 lg:py-20">
        <div className="container mx-auto px-4">
          {/* Section heading */}
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
              Best Sellers
            </p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]"
              style={{ fontFamily: "ruddy, serif" }}
            >
              Our Favourite Products
            </h2>
          </div>

          {/* Splide carousel */}
          <div className="product-carousel [&_.splide__track]:overflow-visible">
            <style>{`
              .product-carousel .splide__arrow {
                background: rgba(255,255,255,0.9);
                border-radius: 50%;
              }
              .product-carousel .splide__arrow svg {
                fill: rgb(104,48,40);
              }
              .product-carousel .splide__arrow:hover {
                background: rgb(255,255,255);
              }
            `}</style>
            <Splide
              options={{
                type: "slide",
                perPage: 4,
                perMove: 1,
                gap: "1.5rem",
                arrows: true,
                pagination: false,
                rewind: true,
                breakpoints: {
                  1024: { perPage: 3 },
                  768: { perPage: 2 },
                  480: { perPage: 1, padding: { right: "4rem" } },
                },
              }}
              aria-label="Our favourite products"
            >
              {products.map((product, i) => (
                <SplideSlide key={i}>
                  <div className="flex flex-col items-center text-center group pb-4">
                    {/* Circular product image */}
                    <a
                      href={product.href}
                      className="block relative w-44 h-44 rounded-full overflow-hidden border-2 border-[rgb(104,48,40)] mb-4 transition-transform duration-300 group-hover:scale-105"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="176px"
                      />
                    </a>

                    {/* Subtitle */}
                    {product.subtitle && (
                      <p className="text-xs text-[rgb(104,48,40)] opacity-70 mb-1">
                        {product.subtitle}
                      </p>
                    )}

                    {/* Product name */}
                    <a
                      href={product.href}
                      className="font-bold text-sm text-[rgb(104,48,40)] mb-2 hover:underline"
                    >
                      {product.name}
                    </a>

                    {/* Star rating */}
                    <StarRating rating={product.rating} />

                    {/* Shop Now CTA */}
                    <a
                      href={product.href}
                      className="mt-4 inline-block rounded-full border-2 border-[rgb(104,48,40)] bg-[rgb(104,48,40)] text-white text-sm font-bold px-5 py-2 transition-colors duration-200 hover:bg-transparent hover:text-[rgb(104,48,40)]"
                      style={{ fontFamily: "ruddy, serif" }}
                    >
                      Shop Now
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
        </div>
      </section>
    </>
  )
}
