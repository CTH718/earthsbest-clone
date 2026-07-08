import { EarthsBestLogo, InstagramIcon, FacebookIcon, WaveSeparator } from "@/components/icons";

export default function SiteFooter() {
  return (
    <footer>
      {/* Wave transition to gold */}
      <div className="text-[rgb(245,199,25)] bg-[rgb(255,238,174)] overflow-hidden">
        <WaveSeparator className="w-full block" />
      </div>

      {/* Main footer — gold background */}
      <div className="bg-[rgb(245,199,25)] px-6 lg:px-16 pt-12 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">

            {/* Col 1: Logo + tagline + social */}
            <div>
              <div className="mb-6">
                <EarthsBestLogo className="w-20" />
              </div>
              <p className="text-sm text-[rgb(104,48,40)] mb-6 max-w-[260px] leading-relaxed">
                We have been doing what&apos;s best for little ones since 1985, producing simple, quality food
                you can trust. All because we believe every little one deserves to grow a love of good food.
              </p>
              <div className="flex gap-5 mb-6">
                <a
                  href="https://www.instagram.com/earthsbest/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[rgb(104,48,40)] hover:opacity-75 transition-opacity"
                >
                  <InstagramIcon className="w-7 text-[rgb(104,48,40)]" />
                  <span className="font-bold text-sm">Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/earthsbest/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[rgb(104,48,40)] hover:opacity-75 transition-opacity"
                >
                  <FacebookIcon className="w-7 text-[rgb(104,48,40)]" />
                  <span className="font-bold text-sm">Facebook</span>
                </a>
              </div>
              <p className="text-sm text-[rgb(104,48,40)] opacity-70">
                © {new Date().getFullYear()} The Hain Celestial Group, Inc
              </p>
            </div>

            {/* Col 2: Support */}
            <div>
              <h3 className="font-['ruddy'] font-bold text-lg text-[rgb(104,48,40)] mb-4">
                Support
              </h3>
              <ul className="space-y-3">
                {[
                  { label: "Contact", href: "/contact" },
                  { label: "FAQs", href: "/faqs" },
                  { label: "Our Standards", href: "/our-standards" },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm text-[rgb(104,48,40)] hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Legals */}
            <div>
              <h3 className="font-['ruddy'] font-bold text-lg text-[rgb(104,48,40)] mb-4">
                Legals
              </h3>
              <ul className="space-y-3">
                {[
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  { label: "Terms of Use", href: "/terms-of-use" },
                  { label: "Cookie Policy", href: "/cookie-policy" },
                  { label: "Do Not Sell or Share My Personal Information", href: "/do-not-sell" },
                  { label: "Limit The Use of My Sensitive Personal Information", href: "/limit-use" },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm text-[rgb(104,48,40)] hover:underline leading-tight">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fine print */}
          <div className="pt-6 border-t border-[rgba(104,48,40,0.2)]">
            <p className="text-xs text-[rgb(104,48,40)] opacity-80 mb-2 leading-relaxed">
              *Earth&apos;s Best® infant formula, baby food purees, finger foods, and toddler snacks are certified organic (excluding select Earth&apos;s Best® yogurt and frozen products).
            </p>
            <p className="text-xs text-[rgb(104,48,40)] opacity-80 leading-relaxed">
              Sesame Street® and associated characters, trademarks and design elements are owned and licensed by Sesame Workshop. © {new Date().getFullYear()} Sesame Workshop. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
