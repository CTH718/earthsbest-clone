import Image from "next/image"
import { StarIcon } from "@/components/icons"

interface Review {
  rating: number
  text: string
  reviewer: string
  image?: string
}

const reviews: Review[] = [
  {
    rating: 5,
    text: "My baby absolutely loves the formula! It's the only brand I trust for my little one. Pure ingredients with no added fillers — I can see the quality difference.",
    reviewer: "Sarah M., mama of 2",
    image: "/images/reviews/review-babyformula.jpg",
  },
  {
    rating: 5,
    text: "We started with Earth's Best oatmeal cereal at 4 months and it's been a total game changer. So easy to prepare and my baby cleans the bowl every time!",
    reviewer: "James & Lisa K.",
    image: "/images/reviews/review-babypouch.jpg",
  },
  {
    rating: 5,
    text: "Love that everything is certified organic. The pouches are perfect for our busy lifestyle — grab and go nutrition I actually feel good about.",
    reviewer: "Priya T., first-time mom",
    image: "/images/reviews/review-toddlerpouch.jpg",
  },
]

function StarRow({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "lg" ? "w-7 h-7" : size === "md" ? "w-6 h-6" : "w-5 h-5"
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} filled={i <= rating} className={`${sizeClass} text-[rgb(245,199,25)]`} />
      ))}
    </div>
  )
}

export default function ReviewsSection() {
  return (
    <section className="bg-[rgb(253,246,241)] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
            Community
          </p>
          <h2 className="font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(104,48,40)] mb-4">
            What Parents Are Saying
          </h2>
          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-3">
            <StarRow rating={5} size="lg" />
            <span className="font-bold text-lg text-[rgb(104,48,40)]">4.8 out of 5</span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
              <StarRow rating={review.rating} />
              <p className="text-sm text-[rgb(104,48,40)] mt-3 mb-4 leading-relaxed line-clamp-4">
                &ldquo;{review.text}&rdquo;
              </p>
              {review.image && (
                <div className="mb-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                    <Image
                      src={review.image}
                      alt="Product"
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                </div>
              )}
              <p className="text-xs font-bold uppercase tracking-wide text-[rgb(104,48,40)] opacity-70">
                — {review.reviewer}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="/reviews" className="btn -brown">
            <span>See All Reviews</span>
          </a>
        </div>
      </div>
    </section>
  )
}
