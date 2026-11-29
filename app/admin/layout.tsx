import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | NeatNest Cleaning",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-warm-50 flex flex-col">
      {/* 
        We don't include the main site header/footer here to keep the 
        dashboard focused, but this layout wraps all /admin routes.
      */}
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}
