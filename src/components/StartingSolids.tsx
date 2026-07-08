import Image from "next/image"

export default function StartingSolids() {
  return (
    <section className="bg-[rgb(222,171,216)] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left: Text content */}
          <div className="lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(104,48,40)] mb-3">
              Feeding Guide
            </p>
            <h2 className="font-['Food_Truck'] text-5xl lg:text-7xl text-[rgb(104,48,40)] mb-4 uppercase leading-none">
              Starting Solids
            </h2>
            <p className="font-['ruddy'] text-xl lg:text-2xl text-[rgb(104,48,40)] font-bold mb-4 leading-snug">
              Everything you need to know about introducing foods
            </p>
            <p className="text-base text-[rgb(104,48,40)] mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Introducing solids can feel overwhelming. We&apos;re here to help every step of the way —{" "}
              from first purees to finger foods and beyond.
            </p>

            {/* CTA button */}
            <div className="flex justify-center lg:justify-start">
              <a href="/starting-solids" className="btn -purple">
                <span>Ready to start solids?</span>
              </a>
            </div>
          </div>

          {/* Right: Product image */}
          <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-sm h-[300px] lg:h-[420px]">
              <Image
                src="/images/nav/starting-solids-hero.jpg"
                alt="Earth's Best starting solids products"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 384px, 480px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
