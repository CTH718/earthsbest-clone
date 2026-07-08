import Image from "next/image"

const ageCategories = [
  { label: "Newborn",    href: "/products?age=newborn",   icon: "/images/age/newborn@2x.jpg" },
  { label: "4 Months+", href: "/products?age=4-months",  icon: "/images/age/4-months@2x.jpg" },
  { label: "6 Months+", href: "/products?age=6-months",  icon: "/images/age/6-months@2x.jpg" },
  { label: "9 Months+", href: "/products?age=9-months",  icon: "/images/age/9-months@2x.jpg" },
  { label: "2 Years+",  href: "/products?age=24-months", icon: "/images/age/24-months@2x.jpg" },
  { label: "4 Years+",  href: "/products?age=4-years",   icon: "/images/age/4-years@2x.jpg" },
]

export default function ShopByAge() {
  return (
    <section className="py-16 lg:py-24 bg-[rgb(255,238,174)]">
      <div className="container mx-auto px-4">
        {/* Heading area with watermark */}
        <div className="text-center mb-12 relative">
          {/* Watermark */}
          <span className="absolute inset-0 flex items-center justify-center font-['Food_Truck'] text-[7rem] lg:text-[9rem] text-[rgba(104,48,40,0.05)] uppercase pointer-events-none select-none leading-none whitespace-nowrap overflow-hidden">
            YOUR LITTLE ONE
          </span>
          <p className="relative text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
            Shop by Age
          </p>
          <h2 className="relative font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
            Find the Perfect Food<br />for Your Little One
          </h2>
        </div>

        {/* Age cards */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
          {ageCategories.map((cat) => (
            <a key={cat.label} href={cat.href}
               className="group flex flex-col items-center gap-3">
              <div className="relative w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden border-[3px] border-[rgb(104,48,40)] ring-4 ring-offset-4 ring-offset-[rgb(255,238,174)] ring-transparent transition-all duration-300 group-hover:scale-105 group-hover:ring-[rgb(104,48,40)]">
                <Image
                  src={cat.icon}
                  alt={cat.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 112px, 144px"
                />
              </div>
              <span className="font-bold text-sm text-[rgb(104,48,40)] text-center">
                {cat.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
