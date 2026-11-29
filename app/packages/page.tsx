import Link from "next/link";
import { PACKAGES } from "../lib/data";
import { formatPKR } from "../lib/utils";

export const metadata = {
  title: "Cleaning Packages",
  description: "Bundled professional cleaning packages for transparent pricing.",
};

export default function PackagesPage() {
  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      {/* ─── Header ──────────────────────────────────────────────────── */}
      <div className="bg-teal-900 text-white py-16 md:py-24">
        <div className="container-narrow text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Cleaning Packages</h1>
          <p className="text-lg md:text-xl text-teal-100">
            Convenient, pre-defined cleaning bundles designed to cover your most common needs.
          </p>
        </div>
      </div>

      <div className="container-narrow py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PACKAGES.map((pkg) => (
            <div 
              key={pkg.slug} 
              className={`bg-white rounded-2xl flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                pkg.slug === "deep-refresh" 
                  ? "border-2 border-teal-500 shadow-xl relative z-10 lg:-mt-4 lg:mb-4" 
                  : "border border-warm-200 shadow-sm"
              }`}
            >
              {pkg.slug === "deep-refresh" && (
                <div className="bg-teal-500 text-white text-center py-2 text-sm font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="p-8 pb-6 border-b border-warm-100 flex-1">
                <h2 className="text-2xl font-bold mb-2">{pkg.name}</h2>
                <p className="text-ink-600 mb-6">{pkg.tagline}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-ink-900">{formatPKR(pkg.startingPrice)}</span>
                  <p className="text-xs text-ink-500 mt-2 italic">{pkg.priceBasis}</p>
                  <p className="text-xs text-ink-500 mt-1">{pkg.propertyAssumption}</p>
                </div>

                <Link 
                  href={`/quote?package=${pkg.slug}`} 
                  className={`btn w-full mb-8 ${
                    pkg.slug === "deep-refresh" ? "btn-primary" : "btn-outline"
                  }`}
                >
                  Request This Package
                </Link>

                <h3 className="font-bold text-sm uppercase tracking-wider text-ink-900 mb-4">Included</h3>
                <ul className="space-y-3 mb-8">
                  {pkg.included.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-ink-700">
                      <svg className="w-5 h-5 text-teal-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>

                {pkg.exclusions.length > 0 && (
                  <>
                    <h3 className="font-bold text-sm uppercase tracking-wider text-ink-400 mb-4">Excluded</h3>
                    <ul className="space-y-3 mb-8">
                      {pkg.exclusions.map((item, i) => (
                        <li key={i} className="flex items-start text-sm text-ink-500">
                          <span className="text-ink-300 mr-3 mt-0.5 flex-shrink-0">✕</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white p-8 rounded-xl border border-warm-200 max-w-3xl mx-auto text-center shadow-sm">
          <h3 className="text-xl font-bold mb-4">Custom Requirements?</h3>
          <p className="text-ink-600 mb-6">
            If our standard packages don&apos;t quite fit what you&apos;re looking for, we&apos;re happy to build 
            a custom service plan for your home or office.
          </p>
          <Link href="/services" className="text-teal-700 font-medium hover:underline inline-flex items-center">
            View individual services
            <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
