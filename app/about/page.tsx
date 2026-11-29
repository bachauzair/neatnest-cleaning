import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us",
  description: "Learn about NeatNest Cleaning's approach and commitment to quality.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-teal-900 text-white py-16 md:py-24">
        <div className="container-narrow text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About NeatNest</h1>
          <p className="text-lg md:text-xl text-teal-100">
            We believe a clean space shouldn't require your weekend.
          </p>
        </div>
      </div>

      <div className="container-narrow py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">Our Approach</h2>
            <p className="text-ink-700 leading-relaxed mb-4">
              NeatNest Cleaning was founded on a simple premise: reliable, high-quality cleaning 
              services should be easy to book and consistently excellent.
            </p>
            <p className="text-ink-700 leading-relaxed mb-4">
              We know that inviting someone into your home or office requires trust. That's why 
              our approach focuses on clear communication, strict checklists, and respect for 
              your space. We don't just wipe surfaces; we follow a systematic process to ensure 
              nothing is overlooked.
            </p>
            <p className="text-ink-700 leading-relaxed">
              Whether we're performing a weekly touch-up or a thorough move-out clean, our goal 
              remains the same: to give you back your time.
            </p>
          </div>
          <div className="w-full md:w-1/2">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/team.jpg"
                alt="Two professional NeatNest cleaners smiling in a bright living room"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-warm-50 rounded-2xl p-8 md:p-12 border border-warm-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Sets Us Apart</h2>
            <p className="text-ink-600 max-w-2xl mx-auto">
              We focus on getting the fundamentals right every single time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-warm-100 flex gap-4">
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Defined Checklists</h3>
                <p className="text-ink-600 text-sm">
                  We don't guess what needs cleaning. Our teams follow specific checklists for each service type, ensuring consistent results.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-warm-100 flex gap-4">
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Clear Communication</h3>
                <p className="text-ink-600 text-sm">
                  From initial quotation to arrival times, we keep you informed. No confusing pricing or vague arrival windows.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-warm-100 flex gap-4">
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Respect for Your Space</h3>
                <p className="text-ink-600 text-sm">
                  We treat your home and belongings with the utmost care, ensuring everything is put back exactly where we found it.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-warm-100 flex gap-4">
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Secure & Professional</h3>
                <p className="text-ink-600 text-sm">
                  Our professional teams are trained to follow secure key-holding procedures and maintain client confidentiality.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold mb-4">Ready to experience the NeatNest standard?</h2>
          <Link href="/quote" className="btn btn-primary">
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
