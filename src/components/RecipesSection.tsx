import Image from "next/image"

const recipes = [
  {
    title: "Tropical Broccoli Jungle Smoothie",
    href: "/recipes/tropical-broccoli-jungle",
    image: "/images/recipes/tropical-broccoli-jungle.jpg",
    tag: "Smoothies",
  },
  {
    title: "Veggie Omelette Fingers",
    href: "/recipes/veggie-omelette-fingers",
    image: "/images/recipes/veggie-omelette-fingers.jpg",
    tag: "Finger Foods",
  },
]

export default function RecipesSection() {
  return (
    <section className="bg-[rgb(255,238,174)] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
            Get Cooking
          </p>
          <h2 className="font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)]">
            Yummy Recipes
          </h2>
        </div>

        {/* Recipe grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
          {recipes.map((recipe) => (
            <a
              key={recipe.href}
              href={recipe.href}
              className="group block rounded-2xl overflow-hidden bg-[rgb(253,246,241)] hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              {/* Content */}
              <div className="p-5">
                <p className="font-bold text-base text-[rgb(104,48,40)] mb-3 leading-snug line-clamp-2">
                  {recipe.title}
                </p>
                <span className="inline-block px-3 py-1 rounded-full bg-[rgb(255,244,201)] text-xs font-bold text-[rgb(104,48,40)]">
                  {recipe.tag}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="/recipes" className="btn -yellow">
            <span>See All Recipes</span>
          </a>
        </div>
      </div>
    </section>
  )
}
