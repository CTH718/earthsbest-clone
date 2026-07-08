import Image from "next/image"
import { WaveSeparator } from "@/components/icons"

const categories = [
  { label: "Baby Food",       href: "/products/baby-food",  image: "/images/category/baby-food.jpg" },
  { label: "Organic Formula", href: "/products/formula",    image: "/images/category/organic-formula.jpg" },
  { label: "Toddler Snacks",  href: "/products/snacks",     image: "/images/category/toddler-snacks.jpg" },
]

export default function ShopByCategory() {
  return (
    <>
      {/* Wave transition from yellow to cream */}
      <div className="text-[rgb(253,246,241)] bg-[rgb(255,238,174)] overflow-hidden">
        <WaveSeparator className="w-full block" />
      </div>

      <section className="bg-[rgb(253,246,241)] py-12 lg:py-20">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
              Explore Our Products
            </p>
            <h2 className="font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
              Shop by Category
            </h2>
          </div>

          {/* Category grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 max-w-4xl mx-auto">
            {categories.map((cat) => (
              <a
                key={cat.label}
                href={cat.href}
                className="group relative rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 320px"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(104,48,40,0.75)] via-transparent to-transparent" />
                {/* Label */}
                <span className="absolute bottom-4 left-4 right-4 text-white font-bold text-sm lg:text-base font-['ruddy']">
                  {cat.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
