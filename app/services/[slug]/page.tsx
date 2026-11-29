import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { SERVICES, getServiceBySlug } from "../../lib/data";
import { formatPKR } from "../../lib/utils";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  
  if (!service) {
    return { title: "Service Not Found" };
  }
  
  return {
    title: service.name,
    description: service.description,
  };
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      {/* ─── Header ──────────────────────────────────────────────────── */}
      <div className="relative bg-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <Image
            src={service.image}
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container-narrow relative z-10 py-16 md:py-24">
          <Link href="/services" className="inline-flex items-center text-teal-200 hover:text-white text-sm font-medium mb-8 transition-colors">
            <span aria-hidden="true" className="mr-2">←</span>
            Back to Services
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">{service.name}</h1>
            <p className="text-xl md:text-2xl text-teal-100 mb-8">{service.tagline}</p>
            <Link href={`/quote?service=${service.slug}`} className="btn bg-white text-teal-900 hover:bg-warm-50 border-none">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>

      <div className="container-narrow py-12">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* ─── Main Content ──────────────────────────────────────────── */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl p-8 border border-warm-200 shadow-sm mb-8">
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-ink-700 leading-relaxed mb-8">{service.description}</p>
              
              <h3 className="text-lg font-bold mb-4">Who is this for?</h3>
              <ul className="space-y-3 mb-8">
                {service.suitedFor.map((item, i) => (
                  <li key={i} className="flex items-start text-ink-700">
                    <svg className="w-5 h-5 text-teal-500 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-xl p-8 border border-warm-200 shadow-sm">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mr-3 text-sm">✓</span>
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {service.included.map((item, i) => (
                    <li key={i} className="flex items-start text-ink-700 text-sm">
                      <span className="text-teal-500 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl p-8 border border-warm-200 shadow-sm">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center mr-3 text-sm">✕</span>
                  What&apos;s Excluded
                </h3>
                <ul className="space-y-3">
                  {service.excluded.map((item, i) => (
                    <li key={i} className="flex items-start text-ink-700 text-sm">
                      <span className="text-red-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {service.faqs.length > 0 && (
              <div className="bg-white rounded-xl p-8 border border-warm-200 shadow-sm">
                <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {service.faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-ink-900 mb-2">{faq.question}</h4>
                      <p className="text-ink-600 text-sm">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ─── Sidebar ───────────────────────────────────────────────── */}
          <div className="lg:w-1/3 lg:sticky lg:top-24 w-full">
            <div className="bg-white rounded-xl border border-warm-200 shadow-sm overflow-hidden mb-6">
              <div className="bg-warm-100 p-6 border-b border-warm-200">
                <h3 className="font-bold text-ink-900 uppercase tracking-wider text-sm mb-2">Pricing Guidance</h3>
                <div className="flex items-baseline mb-2">
                  <span className="text-sm font-semibold text-ink-500 mr-2">From</span>
                  <span className="text-3xl font-bold text-ink-900">{formatPKR(service.startingPrice)}</span>
                </div>
                <p className="text-xs text-ink-500 italic">
                  * Illustrative demo price {service.priceBasis}
                </p>
              </div>
              
              {service.extras.length > 0 && (
                <div className="p-6">
                  <h4 className="font-semibold text-ink-900 mb-4 text-sm">Optional Extras</h4>
                  <ul className="space-y-3">
                    {service.extras.map((extra) => (
                      <li key={extra.id} className="flex justify-between items-center text-sm">
                        <span className="text-ink-700">{extra.name}</span>
                        <span className="font-medium text-ink-900">+{formatPKR(extra.price)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="p-6 pt-0">
                <Link href={`/quote?service=${service.slug}`} className="btn btn-primary w-full">
                  Request a Quote
                </Link>
                <p className="text-xs text-center text-ink-500 mt-4">
                  No payment required until quote is accepted.
                </p>
              </div>
            </div>
            
            <div className="bg-teal-50 rounded-xl p-6 border border-teal-100 text-center">
              <h4 className="font-semibold text-teal-900 mb-2">Need a custom plan?</h4>
              <p className="text-sm text-teal-800 mb-4">
                We can tailor our checklists to suit your specific requirements.
              </p>
              <Link href="/contact" className="text-sm font-medium text-teal-700 hover:underline">
                Contact us to discuss
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
