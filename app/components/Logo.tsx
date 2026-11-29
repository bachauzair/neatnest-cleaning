import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-teal-800 hover:text-teal-900 transition-colors">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <path
          d="M16 2L3 11V26C3 27.1046 3.89543 28 5 28H27C28.1046 28 29 27.1046 29 26V11L16 2Z"
          fill="currentColor"
          fillOpacity="0.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 12C16 12 21 15 21 19C21 21.7614 18.7614 24 16 24C13.2386 24 11 21.7614 11 19C11 15 16 12 16 12Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-bold text-xl tracking-tight">NeatNest</span>
    </Link>
  );
}
