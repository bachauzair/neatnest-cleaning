import Image from "next/image";
import Link from "next/link";
import { SERVICES, PACKAGES, BEFORE_AFTER, HOME_FAQS } from "./lib/data";
import { formatPKR } from "./lib/utils";

export const metadata = {
  title: "NeatNest Cleaning | Professional Home & Office Cleaning in Lahore",
};

export default function Home() {
  const heroImage = "/images/hero.jpg";
  const beforeAfter = BEFORE_AFTER[0];

  return (
    <>
      {/* ─── Hero Section ────────────────────────────────────────────── */}
      <section className="relative bg-warm-100 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt="A bright, airy modern living room that has just been professionally cleaned"
            fill
            priority
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-warm-100 via-warm-100/90 to-transparent" />
        </div>

        <div className="container-narrow relative z-10 py-16 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ink-900 mb-6 leading-tight">
              A cleaner home. <br />
              <span className="text-teal-700">More time for you.</span>
            </h1>
            <p className="text-lg md:text-xl text-ink-700 mb-8 max-w-xl">
              Professional, reliable cleaning services for homes and offices in Lahore. 
              We handle the chores so you can focus on what matters most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/quote" className="btn btn-primary btn-lg">
                Get a Quote
              </Link>
              <Link href="/services" className="btn btn-secondary btn-lg">
                Explore Services
              </Link>
              <Link href="/ai-estimator" className="btn bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 btn-lg flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-mint-500"></span>
                </span>
                Try AI Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services Overview ───────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Cleaning services you can trust</h2>
            <p className="text-ink-600">
              Whether you need regular upkeep or a detailed deep clean, our experienced teams 
              follow strict checklists to ensure nothing is missed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.slug} className="card flex flex-col h-full">
                <div className="relative h-48 w-full">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                  <p className="text-ink-600 text-sm mb-6 flex-1">
                    {service.tagline}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-teal-700 font-medium hover:text-teal-800 text-sm flex items-center gap-1"
                  >
                    View details
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3-Step Process ──────────────────────────────────────────── */}
      <section className="section bg-warm-50">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How it works</h2>
            <p className="text-ink-600">Simple, transparent, and built around your convenience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center px-4">
              <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Tell us what you need</h3>
              <p className="text-ink-600 text-sm">
                Use our quick online form to select your service, property size, and preferred schedule.
              </p>
            </div>
            <div className="text-center px-4 relative">
              <div className="hidden md:block absolute top-8 left-0 w-full h-px bg-teal-200 -z-10" />
              <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 bg-warm-50 border-4 border-warm-50">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Receive your quote</h3>
              <p className="text-ink-600 text-sm">
                We&apos;ll review your requirements and send a clear, personalised quotation with no hidden fees.
              </p>
            </div>
            <div className="text-center px-4 relative">
              <div className="hidden md:block absolute top-8 -left-1/2 w-full h-px bg-teal-200 -z-10" />
              <div className="w-16 h-16 bg-teal-700 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 bg-warm-50 border-4 border-warm-50">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Confirm your visit</h3>
              <p className="text-ink-600 text-sm">
                Accept the quote to secure your booking. Our team will arrive on time and fully equipped.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Packages ───────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold mb-4">Popular Packages</h2>
              <p className="text-ink-600">
                Not sure what you need? Choose from our most requested cleaning bundles.
              </p>
            </div>
            <Link href="/packages" className="btn btn-outline whitespace-nowrap">
              View All Packages
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className={`card p-8 flex flex-col ${
                  pkg.slug === "deep-refresh" ? "border-teal-500 shadow-md relative" : ""
                }`}
              >
                {pkg.slug === "deep-refresh" && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-ink-600 text-sm mb-6">{pkg.tagline}</p>
                
                <div className="mb-8">
                  <span className="text-3xl font-bold text-ink-900">
                    {formatPKR(pkg.startingPrice)}
                  </span>
                  <span className="text-ink-500 text-sm ml-1">*</span>
                  <p className="text-xs text-ink-500 mt-2">{pkg.propertyAssumption}</p>
                </div>

                <ul className="flex-1 space-y-3 mb-8">
                  {pkg.included.slice(0, 5).map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-ink-700">
                      <svg
                        className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                  {pkg.included.length > 5 && (
                    <li className="text-sm text-ink-500 italic ml-8">
                      + {pkg.included.length - 5} more items
                    </li>
                  )}
                </ul>

                <Link
                  href={`/quote?package=${pkg.slug}`}
                  className={`btn w-full ${
                    pkg.slug === "deep-refresh" ? "btn-primary" : "btn-secondary"
                  }`}
                >
                  Request This Package
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-ink-500 mt-8">
            * All prices shown are illustrative demo prices. Final quotations depend on exact requirements.
          </p>
        </div>
      </section>

      {/* ─── Before & After Preview ──────────────────────────────────── */}
      <section className="section bg-teal-900 text-white">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-white">See the difference</h2>
              <p className="text-teal-100 mb-8 text-lg">
                We take pride in our attention to detail. From everyday messes to post-renovation 
                dust, our teams know how to restore your space to its best condition.
              </p>
              <Link href="/gallery" className="btn bg-white text-teal-900 hover:bg-warm-50">
                View Full Gallery
              </Link>
            </div>
            
            <div className="bg-white/10 p-2 md:p-4 rounded-xl">
              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-2">Before</p>
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <Image
                      src={beforeAfter.before.src}
                      alt={beforeAfter.before.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-2">After</p>
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <Image
                      src={beforeAfter.after.src}
                      alt={beforeAfter.after.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-teal-200/60 mt-4 text-center italic">
                {beforeAfter.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQs ────────────────────────────────────────────────────── */}
      <section className="section bg-warm-50">
        <div className="container-narrow max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {HOME_FAQS.slice(0, 4).map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-warm-200">
                <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                <p className="text-ink-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ───────────────────────────────────────────────── */}
      <section className="section bg-white text-center">
        <div className="container-narrow max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for a cleaner home?</h2>
          <p className="text-lg text-ink-600 mb-8">
            Request a personalised quote today. It takes less than two minutes.
          </p>
          <Link href="/quote" className="btn btn-primary btn-lg">
            Request a Quote Now
          </Link>
        </div>
      </section>
    </>
  );
}
