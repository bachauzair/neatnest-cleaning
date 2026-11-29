import Link from "next/link";
import Logo from "./Logo";
import { NAV_LINKS, SERVICE_AREAS } from "../lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-warm-200 pt-12 pb-8 mt-auto">
      <div className="container-narrow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-ink-500 text-sm mb-4">
              Professional cleaning services tailored for homes and offices in Lahore.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900 mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-600 hover:text-teal-700 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900 mb-4">Service Area</h3>
            <ul className="flex flex-col gap-3">
              <li className="text-ink-600 text-sm">
                Serving {SERVICE_AREAS[0].name} including:
              </li>
              {SERVICE_AREAS[0].zones.slice(0, 5).map((zone) => (
                <li key={zone} className="text-ink-500 text-sm">
                  • {zone}
                </li>
              ))}
              <li className="text-ink-500 text-sm italic">and surrounding areas</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900 mb-4">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm text-ink-600">
              <li>
                <Link href="/contact" className="hover:text-teal-700 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-teal-700 font-medium hover:underline">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warm-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ink-500 text-sm text-center md:text-left">
            &copy; {currentYear} NeatNest Cleaning (Fictional Concept). All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="text-ink-500 hover:text-teal-700 text-sm transition-colors"
            >
              Privacy & Demo Info
            </Link>
            <Link
              href="/admin"
              className="text-ink-500 hover:text-teal-700 text-sm transition-colors"
            >
              Admin Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
