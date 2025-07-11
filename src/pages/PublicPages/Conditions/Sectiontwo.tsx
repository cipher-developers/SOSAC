import React from "react";

const Sectiontwo = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Terms &amp; Condition</h1>
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              1. Use of the Website
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                The website is for informational and donation purposes only.
              </li>
              <li>
                You agree not to misuse content (e.g., unauthorized copying,
                hacking, or fraudulent donations).
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              2. Donations &amp; Payments
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Donations: All donations are voluntary and non-refundable unless
                an error occurs (contact us within 7 days).
              </li>
              <li>
                Tax Deductibility: Check local laws for tax benefits; SOSAC is a
                Dutch nonprofit (ANBI status).
              </li>
              <li>
                Payment Security: We use encrypted payment gateways (e.g.,
                Stripe, PayPal). SOSAC is not liable for third-party breaches.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              3. Intellectual Property
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                All content (logos, text, images) is owned by SOSAC or licensed
                partners.
              </li>
              <li>
                Permissions: Contact us to reuse materials (e.g., project
                photos, reports).
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              4. Privacy
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Your data is handled per our Privacy Policy. We never sell donor
                information.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              5. Limitation of Liability
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>SOSAC is not liable for:</li>
              <ul className="list-disc list-inside ml-6 space-y-2">
                <li>Website downtime or technical errors.</li>
                <li>Indirect damages from donation transactions.</li>
                <li>Accuracy of third-party links (e.g., UN partners).</li>
              </ul>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              6. Governing Law
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                These Terms are governed by Dutch law. Disputes will be resolved
                in Dutch courts.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#997455] mb-2">
              7. Changes to Terms
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                We may update these Terms. Continued use after changes implies
                acceptance.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
