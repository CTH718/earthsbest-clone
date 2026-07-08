const items = [
  "Organic Goodness",
  "Simply Made",
  "For Little Ones",
  "Yummy & Nutritious",
  "Trusted Since 1985",
  "Certified Organic",
  "Non-GMO",
]

export default function MarqueeTicker() {
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden bg-[rgb(252,167,108)] py-5 my-0">
      {/* Subtle top border */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-[rgb(104,48,40)] opacity-20" />

      <div className="animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 font-['Food_Truck'] text-2xl lg:text-3xl text-[rgb(104,48,40)] uppercase px-8"
          >
            {item}
            <span className="text-[rgb(104,48,40)] opacity-60 text-lg">✦</span>
          </span>
        ))}
      </div>

      {/* Subtle bottom border */}
      <div className="absolute bottom-0 inset-x-0 h-0.5 bg-[rgb(104,48,40)] opacity-20" />
    </div>
  )
}
