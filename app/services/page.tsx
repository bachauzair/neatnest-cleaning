import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "../lib/data";

export const metadata = {
  title: "Cleaning Services",
  description: "Professional cleaning services for homes and offices in Lahore.",
};

export default function ServicesPage() {
  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      {/* ─── Header ──────────────────────────────────────────────────── */}
      <div className="bg-teal-900 text-white py-16 md:py-24">
        <div className="container-narrow text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Our Services</h1>
          <p className="text-lg md:text-xl text-teal-100">
            From regular upkeep to deep restoration, we offer reliable cleaning solutions 
            tailored to your space and schedule.
          </p>
        </div>
      </div>

      {/* ─── Services List ───────────────────────────────────────────── */}
      <div className="container-narrow py-16">
        <div className="space-y-16">
          {SERVICES.map((service, index) => (
            <div 
              key={service.slug}
              className={`flex flex-col gap-8 md:gap-16 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-4/3 rounded-xl overflow-hidden shadow-lg border border-warm-200">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-3">{service.name}</h2>
                <p className="text-xl text-teal-700 font-medium mb-6">{service.tagline}</p>
                <p className="text-ink-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="mb-8">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-ink-400 mb-3">Best for</h4>
                  <ul className="space-y-2">
                    {service.suitedFor.slice(0, 3).map((item, i) => (
                      <li key={i} className="flex items-start text-ink-700">
                        <span className="text-teal-500 mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link href={`/services/${service.slug}`} className="btn btn-outline">
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* ─── CTA ─────────────────────────────────────────────────────── */}
      <div className="container-narrow mt-8">
        <div className="bg-white rounded-2xl p-8 md:p-12 text-center border border-warm-200 shadow-sm max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Not sure which service you need?</h2>
          <p className="text-ink-600 mb-8 max-w-2xl mx-auto">
            Contact us with a description of your property and what you&apos;re looking to achieve, 
            and we&apos;ll recommend the best approach.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact our Team
          </Link>
        </div>
      </div>
    </div>
  );
}
