export const metadata = {
  title: "Privacy & Demo Information",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="bg-warm-100 border-b border-warm-200 py-12">
        <div className="container-narrow max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy & Demo Information</h1>
          <p className="text-ink-600">
            Important information about how data is handled on this portfolio project.
          </p>
        </div>
      </div>

      <div className="container-narrow py-12 max-w-3xl">
        <div className="prose prose-teal max-w-none">
          <div className="bg-teal-50 border-l-4 border-teal-500 p-6 mb-8 rounded-r-lg">
            <h2 className="text-xl font-bold text-teal-900 mt-0 mb-2">Notice: Fictional Concept Project</h2>
            <p className="text-teal-800 mb-0">
              NeatNest Cleaning is an imaginary professional cleaning business. This website is a 
              concept project built for Bemrix&apos;s web development portfolio. No actual cleaning 
              services are offered, and no real business operations exist.
            </p>
          </div>

          <h2 className="text-2xl font-bold mb-4 mt-8">Submitting Information</h2>
          <p className="text-ink-700 mb-4">
            While the forms on this website (Quotation Request and Contact) are fully functional to 
            demonstrate technical capability, <strong>please do not submit sensitive or real personal information.</strong>
          </p>
          <p className="text-ink-700 mb-6">
            If you wish to test the form functionality, please use sample data (e.g., John Doe, 
            test@example.com).
          </p>

          <h2 className="text-2xl font-bold mb-4 mt-8">What Demo Submissions Store</h2>
          <p className="text-ink-700 mb-4">
            When you submit a form on this site, the application stores the information you provided in 
            a local file on the server. This includes:
          </p>
          <ul className="list-disc pl-6 mb-6 text-ink-700 space-y-2">
            <li>The name, email, and phone number provided in the form.</li>
            <li>The property details and service selections.</li>
            <li>The timestamp of the submission.</li>
            <li>A truncated or anonymised version of your IP address (used strictly for rate limiting to prevent spam).</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4 mt-8">Data Retention</h2>
          <p className="text-ink-700 mb-6">
            This is a demonstration environment. All submitted data is automatically purged on a rolling 
            basis, typically retaining records for no longer than 30 days. The database can also be reset 
            at any time without notice.
          </p>

          <h2 className="text-2xl font-bold mb-4 mt-8">Image Usage & Attribution</h2>
          <p className="text-ink-700 mb-6">
            The images used on this website are illustrative and generated specifically for this project 
            to simulate professional commercial photography. They do not represent actual client homes or staff.
          </p>

          <h2 className="text-2xl font-bold mb-4 mt-8">No Marketing Communications</h2>
          <p className="text-ink-700 mb-6">
            Because this is not a real business, any email address you provide will not be used for 
            marketing purposes. If email functionality is enabled in the demo environment, you may 
            receive a single automated confirmation of your test submission, but nothing further.
          </p>
        </div>
      </div>
    </div>
  );
}
