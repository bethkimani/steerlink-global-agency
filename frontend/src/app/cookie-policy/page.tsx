import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Cookie Policy | Steerlink Global Agency",
  description: "How Steerlink Global Agency Ltd uses cookies and similar technologies, and how to control them.",
};

const sections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "What are cookies?",
    body: (
      <>
        <p>
          Cookies are small text files that a website saves on your device when you visit it. Similar technologies,
          such as local storage and pixels, do the same kind of job. They help a website work properly, remember
          your choices and understand how people use it.
        </p>
        <p>
          In this policy, “cookies” includes these similar technologies. This policy is part of our{" "}
          <a href="/privacy-policy">Privacy Policy</a>.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use cookies",
    body: (
      <>
        <p>We group the cookies we use, or may use, into four categories. Only the first is always on.</p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>What it does</th>
                <th>Default</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Strictly necessary</strong>
                </td>
                <td>
                  Makes the website work and keeps it secure. This includes remembering your cookie choices
                  (stored in your browser as “steerlink-cookie-consent”).
                </td>
                <td>Always on</td>
              </tr>
              <tr>
                <td>
                  <strong>Preferences</strong>
                </td>
                <td>Remembers settings you choose, such as language or region, so you do not have to set them again.</td>
                <td>Off until you accept</td>
              </tr>
              <tr>
                <td>
                  <strong>Analytics</strong>
                </td>
                <td>
                  Tells us, in aggregated form, how many people visit, which pages they use and how they find us, so
                  we can improve the website.
                </td>
                <td>Off until you accept</td>
              </tr>
              <tr>
                <td>
                  <strong>Marketing</strong>
                </td>
                <td>
                  Helps measure the success of our campaigns and shows more relevant information about our services
                  on other platforms.
                </td>
                <td>Off until you accept</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We only switch on preferences, analytics and marketing tools after you agree to them. Which tools are
          active at any time depends on how the website is set up, and this policy describes the categories we use
          or may use.
        </p>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices",
    body: (
      <>
        <p>
          When you first visit, we ask you to accept all cookies, reject the non-essential ones, or choose your own
          settings. You can change your mind at any time:
        </p>
        <p>
          <CookieSettingsButton className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#D4A24C] px-5 py-3 text-base font-semibold !text-[#0B1F3A] no-underline transition hover:bg-[#c4923d] sm:w-auto sm:px-6">
            Open cookie settings
          </CookieSettingsButton>
        </p>
        <h3>Browser settings</h3>
        <p>
          Most browsers let you block or delete cookies. The steps depend on your browser, so look in its help
          section. If you block all cookies, parts of the website may not work as expected.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-party cookies",
    body: (
      <>
        <p>
          Some cookies come from third parties whose tools we use, for example analytics providers, advertising
          platforms, embedded videos or chat tools. These providers set their own cookies and have their own
          privacy policies. We load these tools only in line with the choices you make.
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long cookies last",
    body: (
      <>
        <p>
          <strong>Session cookies</strong> are deleted when you close your browser. <strong>Persistent cookies</strong>{" "}
          stay on your device until they expire or you delete them. We keep your cookie choice for up to 12 months,
          and then we ask you again.
        </p>
      </>
    ),
  },
  {
    id: "legal-basis",
    title: "Legal basis",
    body: (
      <>
        <p>
          We use strictly necessary cookies because they are needed to provide the website you asked for. For all
          other cookies, we rely on your consent under the Data Protection Act, 2019 of Kenya. You can withdraw
          consent at any time through Cookie settings.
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
          We may update this Cookie Policy when we change the cookies we use or when the law changes. The “Last
          updated” date at the top shows the latest version.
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
          If you have questions about how we use cookies, email{" "}
          <a href="mailto:info@steerlinkcx.com">info@steerlinkcx.com</a>.
        </p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      subtitle="What cookies are, how we use them, and how you can control them."
      updated="30 November 2026"
      sections={sections}
    />
  );
}