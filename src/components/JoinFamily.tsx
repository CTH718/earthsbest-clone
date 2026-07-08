import Image from "next/image"

export default function JoinFamily() {
  return (
    <section className="bg-[rgb(255,238,174)] py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Navy card */}
        <div className="relative mx-auto max-w-4xl rounded-3xl bg-[rgb(18,75,138)] px-8 py-16 lg:px-16 lg:py-20 overflow-hidden">

          {/* Decorative image — right side */}
          <div className="absolute right-0 bottom-0 w-48 lg:w-64 h-auto opacity-80 pointer-events-none">
            <Image
              src="/images/join/gfmf-asset.jpg"
              alt=""
              width={256}
              height={320}
              className="object-contain object-bottom"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center max-w-xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[rgb(62,183,185)] mb-3">
              Be Part of the Family
            </p>
            <h2 className="font-['ruddy'] text-4xl lg:text-5xl font-bold text-[rgb(62,183,185)] mb-6 leading-tight">
              Join the Earth&apos;s Besties™ Family
            </h2>
            <p className="text-white text-base lg:text-lg mb-8 leading-relaxed">
              Get exclusive recipes, helpful parenting tips, and special offers delivered straight to your inbox. Because every little one deserves the best start.
            </p>
            <a
              href="https://besties.earthsbest.com/public/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="btn -yellow"
            >
              <span>Join Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
