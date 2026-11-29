import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Privacy Policy | Steerlink Global Agency",
  description: "How Steerlink Global Agency Ltd collects, uses, shares and protects personal data.",
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This Privacy Policy explains how <strong>Steerlink Global Agency Ltd</strong> (“Steerlink”, “we”, “us”
          or “our”), a company based in Nairobi, Kenya, handles personal data when you visit our website, contact
          us, ask for a proposal or share your details with us as a candidate.
        </p>
        <p>
          For the purposes of the Data Protection Act, 2019 of Kenya (the “Data Protection Act”), we are the data
          controller for the personal data described in this policy. You can reach us at{" "}
          <a href="mailto:info@steerlinkcx.com">info@steerlinkcx.com</a>.
        </p>
      </>
    ),
  },
  {
    id: "scope",
    title: "What this policy covers",
    body: (
      <>
        <p>This policy applies to personal data we collect from:</p>
        <ul>
          <li>visitors to our website;</li>
          <li>businesses and individuals who contact us, request a proposal or ask about our services;</li>
          <li>candidates who share their details with us for current or future opportunities; and</li>
          <li>business contacts, suppliers and partners.</li>
        </ul>
        <p>
          When we provide outsourcing services to a client, we usually handle that client’s customer data on the
          client’s behalf and under their instructions, as a data processor. That data is governed by our agreement
          with the client and the client’s own privacy notice, not by this policy. If you are a customer of one of
          our clients and want to exercise your rights, please contact that client directly.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Personal data we collect",
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Enquiries and proposals:</strong> your name, work email address, company name, phone number,
            the type of enquiry, the service you are interested in and the message you write to us.
          </li>
          <li>
            <strong>Careers and recruitment:</strong> your name, contact details, area of interest, CV and any
            information in it, such as employment history, education, skills and referees.
          </li>
          <li>
            <strong>Correspondence:</strong> emails, messages and call notes when you communicate with us.
          </li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            Technical data such as your IP address, browser type, device type, operating system, language and
            referring page.
          </li>
          <li>Usage data such as the pages you view, how long you stay and the links you click.</li>
          <li>Your cookie choices. See our Cookie Policy for details.</li>
        </ul>
        <h3>Sensitive information</h3>
        <p>
          We do not ask for sensitive personal data (such as health, religion, ethnicity or political opinions) on
          our website or in our recruitment process unless it is needed and the law allows it. Please do not
          include this kind of information in your CV or messages unless we ask for it.
        </p>
      </>
    ),
  },
  {
    id: "how-we-collect",
    title: "How we collect it",
    body: (
      <>
        <p>
          We collect personal data directly from you (for example when you fill in our contact form, email us or
          send us your CV), automatically through cookies and similar technologies, and sometimes from other
          sources such as professional networking platforms, referees or recruitment partners.
        </p>
        <p>
          Our website forms currently prepare your message so that you can send it to us by email. Your details
          reach us only when you send that email.
        </p>
      </>
    ),
  },
  {
    id: "why-we-use-it",
    title: "How and why we use personal data",
    body: (
      <>
        <p>We use personal data for the following purposes, relying on the lawful bases set out in the Data Protection Act:</p>
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Lawful basis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Responding to enquiries and preparing proposals</td>
              <td>Steps needed before entering a contract; legitimate interests</td>
            </tr>
            <tr>
              <td>Delivering and managing our services</td>
              <td>Performance of a contract</td>
            </tr>
            <tr>
              <td>Sourcing, screening and matching candidates to roles</td>
              <td>Consent; steps needed before entering a contract</td>
            </tr>
            <tr>
              <td>Keeping candidate details for future opportunities</td>
              <td>Consent</td>
            </tr>
            <tr>
              <td>Running, securing and improving our website</td>
              <td>Legitimate interests</td>
            </tr>
            <tr>
              <td>Analytics and marketing cookies</td>
              <td>Consent</td>
            </tr>
            <tr>
              <td>Sending information about our services to business contacts</td>
              <td>Consent or legitimate interests, with an easy way to opt out</td>
            </tr>
            <tr>
              <td>Meeting legal, tax and regulatory obligations</td>
              <td>Legal obligation</td>
            </tr>
            <tr>
              <td>Protecting our rights and handling disputes</td>
              <td>Legitimate interests; legal obligation</td>
            </tr>
          </tbody>
        </table>
        <p>
          Where we rely on consent, you can withdraw it at any time. Withdrawing consent does not affect the
          lawfulness of what we did before you withdrew it.
        </p>
      </>
    ),
  },
  {
    id: "recruitment",
    title: "Candidates and recruitment",
    body: (
      <>
        <p>If you share your details with us as a candidate:</p>
        <ul>
          <li>we use them to assess your suitability for confirmed opportunities and, with your consent, for future ones;</li>
          <li>we only share your details with a prospective employer when it is relevant to a role, and we will tell you first;</li>
          <li>we may contact referees only after letting you know;</li>
          <li>submitting your details does not guarantee employment or a placement; and</li>
          <li>you can ask us to update or delete your details at any time.</li>
        </ul>
        <p>
          We only list confirmed openings on our website. If someone contacts you in our name about a job and asks
          for payment, please verify the request with us at{" "}
          <a href="mailto:info@steerlinkcx.com">info@steerlinkcx.com</a> first.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share personal data with",
    body: (
      <>
        <p>We do not sell personal data. We share it only where needed, with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> who help us run our business, such as website hosting, email,
            communication, analytics, document storage and IT support providers. They may only use the data to
            provide services to us.
          </li>
          <li>
            <strong>Clients and prospective employers</strong>, for recruitment purposes and with candidates’
            knowledge.
          </li>
          <li>
            <strong>Professional advisers</strong> such as lawyers, accountants, auditors and insurers.
          </li>
          <li>
            <strong>Authorities and regulators</strong>, where we are required to by law or to protect legal rights.
          </li>
          <li>
            <strong>A buyer or successor</strong>, if our business or part of it is sold or reorganised. We would
            make sure your data stays protected.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <>
        <p>
          We are based in Kenya and serve clients around the world. Some of our service providers, and some
          recipients of recruitment information, may be located outside Kenya. When we transfer personal data out
          of Kenya, we do so in line with the Data Protection Act, for example by making sure the recipient has
          appropriate safeguards, or by relying on your consent where the law allows it.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep personal data",
    body: (
      <>
        <p>We keep personal data only for as long as we need it for the purposes above. Our usual periods are:</p>
        <table>
          <thead>
            <tr>
              <th>Type of data</th>
              <th>How long we keep it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enquiries and proposal requests</td>
              <td>Up to 24 months after our last contact with you</td>
            </tr>
            <tr>
              <td>Candidate details for future opportunities</td>
              <td>Up to 12 months, unless you agree that we may keep them longer</td>
            </tr>
            <tr>
              <td>Client and supplier records</td>
              <td>For the length of the relationship and the period the law requires after it ends</td>
            </tr>
            <tr>
              <td>Cookie choices</td>
              <td>Up to 12 months</td>
            </tr>
          </tbody>
        </table>
        <p>
          When the retention period ends, we delete or anonymise the data, unless the law requires us to keep it.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect personal data",
    body: (
      <>
        <p>
          We use reasonable technical and organisational measures to protect personal data against loss, misuse,
          unauthorised access, disclosure and alteration. These include access controls, secure hosting and
          confidentiality commitments for the people who handle data. No method of transmission over the internet
          is completely secure, so we cannot guarantee absolute security. If a breach is likely to put your rights
          at risk, we will notify the Office of the Data Protection Commissioner and affected people as the law
          requires.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Data Protection Act, you have the right to:</p>
        <ul>
          <li>be informed about how we use your personal data;</li>
          <li>access the personal data we hold about you;</li>
          <li>object to our processing of your personal data;</li>
          <li>ask us to correct data that is wrong or incomplete;</li>
          <li>ask us to delete data that is false, misleading or no longer needed;</li>
          <li>receive your data in a structured, commonly used format where it applies (data portability); and</li>
          <li>withdraw your consent at any time where we rely on it.</li>
        </ul>
        <p>
          If you are in another country, you may have additional rights under the laws that apply to you, and we
          will respect them where they apply.
        </p>
      </>
    ),
  },
  {
    id: "exercise-rights",
    title: "How to use your rights or make a complaint",
    body: (
      <>
        <p>
          To use any of your rights, email <a href="mailto:info@steerlinkcx.com">info@steerlinkcx.com</a> with
          the subject line “Privacy request”. We may need to verify your identity first. We will respond within
          the time the law allows.
        </p>
        <p>
          If you are not happy with how we have handled your data, please tell us first so that we can try to put
          things right. You also have the right to complain to the Office of the Data Protection Commissioner in
          Kenya (<a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">www.odpc.go.ke</a>).
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <>
        <p>
          Our website and services are meant for businesses and adults. We do not knowingly collect personal data
          from anyone under 18. If you think a child has given us their data, please contact us and we will delete
          it.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Links to other websites",
    body: (
      <>
        <p>
          Our website may link to other websites, such as social media or messaging platforms. We are not
          responsible for the privacy practices of those sites, so please read their privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    body: (
      <>
        <p>
          We use cookies and similar technologies as explained in our <a href="/cookie-policy">Cookie Policy</a>.
          You can change your choices at any time using{" "}
          <CookieSettingsButton className="font-semibold text-[#1BB5A6] underline">Cookie settings</CookieSettingsButton>.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <>
        <p>
          We may update this policy from time to time. The “Last updated” date at the top shows when it last
          changed. If we make an important change, we will make it clear on our website.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>
          <strong>Steerlink Global Agency Ltd</strong>
          <br />
          Nairobi, Kenya
          <br />
          Email: <a href="mailto:info@steerlinkcx.com">info@steerlinkcx.com</a>
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How we collect, use, share and protect your personal data, and the choices and rights you have."
      updated="30 November 2026"
      sections={sections}
    />
  );
}