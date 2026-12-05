import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Vatatu Limited handles personal data under UK GDPR.",
};

export default function PrivacyPage() {
  return (
    <main id="main" className="prose-page">
      <div className="container">
        <div className="prose-wrap">
          <p className="eyebrow">
            <span className="eyebrow-dots" aria-hidden="true">
              <span className="dot dot-coral" />
              <span className="dot dot-green" />
              <span className="dot dot-marigold" />
            </span>
            UK GDPR privacy notice
          </p>

          <h1>Privacy notice</h1>
          <p>Last updated 5 December 2026.</p>

          <h2>Who we are</h2>
          <p>
            Vatatu Limited is the data controller for personal data collected through this website.
            Vatatu Limited is registered in England and Wales under company number 17618314.
          </p>
          <p>
            For any privacy question or data request, email{" "}
            <a href="mailto:privacy@vatatu.co">privacy@vatatu.co</a>.
          </p>

          <h2>What data we collect</h2>
          <p>
            This website does not use web forms or collect personal data automatically. If you
            email us directly at <a href="mailto:hello@vatatu.co">hello@vatatu.co</a> or{" "}
            <a href="mailto:privacy@vatatu.co">privacy@vatatu.co</a>, we keep your email address
            and message so we can reply.
          </p>

          <h2>Why we collect it</h2>
          <p>
            We use your email address only to respond to your project enquiry, answer your
            question, or let you know about Kept limited trials if you asked us to. Our lawful
            basis under UK GDPR is legitimate interest or steps taken at your request.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            This site does not set advertising cookies or tracking cookies. We do not use
            third-party ad trackers.
          </p>

          <h2>How long we keep your data</h2>
          <p>
            We keep email correspondence only for as long as needed to handle your enquiry or
            ongoing project, or until you ask us to delete it.
          </p>

          <h2>Your rights</h2>
          <p>Under UK data protection law, you have the right to ask us to do any of the following.</p>
          <ul>
            <li>Give you a copy of the personal data we hold about you.</li>
            <li>Correct inaccurate information.</li>
            <li>Delete your personal data or stop sending you updates.</li>
            <li>Restrict how we use your data or withdraw consent at any time.</li>
          </ul>
          <p>
            You can also complain to the Information Commissioner&apos;s Office (ICO) at{" "}
            <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer">
              ico.org.uk
            </a>{" "}
            if you are unhappy with how we have used your data.
          </p>
        </div>
      </div>
    </main>
  );
}
