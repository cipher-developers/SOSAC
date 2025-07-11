import React from "react";

const Sectiontwo = () => {
  return (
    <>
      <div className="p-6 w-[80%] m-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Privacy Policy
        </h1>
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              1. Introduction
            </h2>
            <p className="text-gray-600 mt-2">
              Stichting SOSAC ("we," "us") respects your privacy. This policy
              explains how we collect, use, and protect your personal data when
              you visit{" "}
              <a
                className="text-orange-600 underline"
                href="http://www.sosac.nl"
              >
                www.sosac.nl
              </a>{" "}
              or interact with our services (donations, newsletters, etc.).
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              2. Data We Collect
            </h2>
            <div className="mt-2 text-gray-600 space-y-2">
              <p className="font-medium text-gray-700">Personal Data:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>
                  Donations: Name, email, address, payment details (processed
                  securely via third-party providers like Stripe/PayPal).
                </li>
                <li>Newsletter Signups: Email address.</li>
                <li>Contact Forms: Name, email, message content.</li>
              </ul>
              <p className="font-medium text-gray-700 mt-4">
                Non-Personal Data:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Cookies (anonymous analytics via Google Analytics).</li>
                <li>
                  IP address, browser type, device info (for security and
                  accessibility optimization).
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              3. How We Use Your Data
            </h2>
            <ul className="list-disc list-inside mt-2 text-gray-600 ml-4 space-y-1">
              <li>Process donations and issue receipts.</li>
              <li>Send updates (if you opt-in).</li>
              <li>Improve website functionality (e.g., WCAG compliance).</li>
              <li>
                Never sell or share data with third parties for marketing.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              4. Data Protection &amp; Security
            </h2>
            <ul className="list-disc list-inside mt-2 text-gray-600 ml-4 space-y-1">
              <li>SSL encryption for all transactions.</li>
              <li>GDPR compliance: Data stored in secure EU-based servers.</li>
              <li>Payment processors adhere to PCI-DSS standards.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              5. Your Rights
            </h2>
            <ul className="list-disc list-inside mt-2 text-gray-600 ml-4 space-y-1">
              <li>Access, correct, or delete your data.</li>
              <li>Opt-out of communications (unsubscribe link in emails).</li>
              <li>Disable cookies via browser settings.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              6. Third-Party Services
            </h2>
            <ul className="list-disc list-inside mt-2 text-gray-600 ml-4 space-y-1">
              <li>
                Google Analytics: Anonymous usage data (opt-out via{" "}
                <a className="text-orange-600 underline" href="#">
                  Google's tool
                </a>
                ).
              </li>
              <li>
                Payment Processors: Stripe/PayPal (review their policies
                separately).
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              7. Changes to This Policy
            </h2>
            <p className="text-gray-600 mt-2">
              Updates will be posted here. Continued use constitutes acceptance.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sectiontwo;
