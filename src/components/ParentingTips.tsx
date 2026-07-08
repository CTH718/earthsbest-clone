import Image from "next/image"

const articles = [
  {
    title: "Formula Feeding Tips & Tricks",
    href: "/helpful-stuff/formula-tips",
    image: "/images/nav/starting-solids-hero.jpg",
    category: "Feeding",
    excerpt: "Everything you need to know about preparing and storing organic infant formula for your baby.",
  },
  {
    title: "Shop Earth's Best on Sesame Street",
    href: "/helpful-stuff/sesame-street",
    image: "/images/nav/menu-sesame-street.jpg",
    category: "Our Products",
    excerpt: "Explore our fun Sesame Street collaboration — making mealtime a joy for toddlers and parents alike.",
  },
]

export default function ParentingTips() {
  return (
    <section className="bg-[rgb(252,236,227)] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
            Advice & Support
          </p>
          <h2 className="font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
            Helpful Stuff
          </h2>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {articles.map((article) => (
            <a
              key={article.href}
              href={article.href}
              className="group block rounded-2xl overflow-hidden bg-[rgb(253,246,241)] hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Content */}
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wide text-[rgb(104,48,40)] opacity-70 mb-2 block">
                  {article.category}
                </span>
                <h3 className="font-['ruddy'] font-bold text-lg text-[rgb(104,48,40)] mb-2 line-clamp-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-[rgb(104,48,40)] opacity-80 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="/helpful-stuff" className="btn -brown">
            <span>See All Articles</span>
          </a>
        </div>
      </div>
    </section>
  )
}
