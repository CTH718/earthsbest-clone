import Image from "next/image"

const pills = [
  { text: "Non-GMO",              icon: "🌿", bg: "bg-[rgb(254,205,211)]" },
  { text: "Organic Farming",      icon: "🌱", bg: "bg-[rgb(219,239,254)]" },
  { text: "Organic Ingredients",  icon: "✓",  bg: "bg-[rgb(212,239,216)]" },
  { text: "No Artificial Colors", icon: "🍎", bg: "bg-[rgb(255,244,201)]" },
]

const ingredientImages = [
  { src: "/images/ingredients/apple.jpg",        alt: "Apple" },
  { src: "/images/ingredients/banana.jpg",       alt: "Banana" },
  { src: "/images/ingredients/blueberry.jpg",    alt: "Blueberry" },
  { src: "/images/ingredients/broccoli.jpg",     alt: "Broccoli" },
  { src: "/images/ingredients/sweet-potato.jpg", alt: "Sweet Potato" },
  { src: "/images/ingredients/oats.jpg",         alt: "Oats" },
]

export default function FoodPhilosophy() {
  return (
    <section className="bg-[rgb(252,236,227)] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: Text */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
              What We Believe
            </p>
            <h2 className="font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)] mb-6 leading-tight">
              Our Food Philosophy
            </h2>
            <p className="text-base lg:text-lg text-[rgb(104,48,40)] mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              We believe every little one deserves the very best start in life. That&apos;s why every
              Earth&apos;s Best® product is made with simple, quality organic ingredients you can trust.
            </p>

            {/* Pills */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              {pills.map((pill) => (
                <span
                  key={pill.text}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm text-[rgb(104,48,40)] ${pill.bg}`}
                >
                  <span>{pill.icon}</span>
                  <span>{pill.text}</span>
                </span>
              ))}
            </div>

            <a href="/our-standards" className="btn -brown">
              <span>Our Standards</span>
            </a>
          </div>

          {/* Right: Ingredient image grid */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="grid grid-cols-3 gap-3 max-w-sm">
              {ingredientImages.map((img) => (
                <div
                  key={img.alt}
                  className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[rgb(104,48,40)]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
