"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { services } from "@/lib/services";

const EMAIL = "info@steerlinkcx.com";

const enquiryTypes = [
  { value: "general", label: "General enquiry" },
  { value: "proposal", label: "Request a proposal" },
  { value: "hiring", label: "Hiring needs / recruitment" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other" },
];

type Values = {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  enquiry: string;
  service: string;
  message: string;
};

const inputClass =
  "mt-3 min-w-0 w-full rounded-sm border border-slate-200 bg-[#F4F7FB] px-4 py-4 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1BB5A6] focus:outline-none focus:ring-2 focus:ring-[#1BB5A6]/30 sm:px-5 sm:text-lg";

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block text-base font-semibold text-[#0B1F3A]">
      {label}
      {required && " *"}
      {children}
    </label>
  );
}

export default function ContactSection({ initialEnquiry }: { initialEnquiry?: string }) {
  const startEnquiry = enquiryTypes.some((t) => t.value === initialEnquiry) ? initialEnquiry! : "";

  const [values, setValues] = useState<Values>({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    enquiry: startEnquiry,
    service: startEnquiry === "hiring" ? "recruitment" : "",
    message: "",
  });
  const [reviewing, setReviewing] = useState(false);

  const set = (key: keyof Values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const enquiryLabel = enquiryTypes.find((t) => t.value === values.enquiry)?.label ?? "";
  const serviceLabel =
    values.service === "undecided"
      ? "Not sure yet"
      : services.find((s) => s.slug === values.service)?.title ?? "Not specified";

  const body = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Company: ${values.company}`,
    `Phone: ${values.phone || "Not provided"}`,
    `Enquiry type: ${enquiryLabel}`,
    `Service of interest: ${serviceLabel}`,
    "",
    values.message,
  ].join("\n");

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Website enquiry: ${enquiryLabel}`
  )}&body=${encodeURIComponent(body)}`;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setReviewing(true);
    document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="bg-[#F4F7FB] py-12 sm:py-16 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:gap-16 sm:px-6 md:px-[60px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Left column */}
        <div>
          <Eyebrow>A conversation with possibilities</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
            We’d like to hear
            <br className="hidden md:block" />
            {" "}from you.
          </h2>
          <p className="mt-6 max-w-[620px] text-base leading-7 text-[#5b6676] sm:mt-8 sm:text-lg sm:leading-8 md:mt-10 md:text-xl md:leading-9">
            Whether you’re exploring outsourcing, seeking talent or considering your next career move,
            connect with our team.
          </p>

          <ul className="mt-12 space-y-10">
            <li className="flex gap-5">
              <Mail className="mt-1 h-7 w-7 shrink-0 text-[#1BB5A6]" aria-hidden />
              <div>
                <p className="text-lg font-bold text-[#0B1F3A]">Email us</p>
                <a href={`mailto:${EMAIL}`} className="mt-1 block break-all text-base text-[#5b6676] hover:text-[#1BB5A6] sm:text-xl">
                  {EMAIL}
                </a>
              </div>
            </li>
            <li className="flex gap-5">
              <MapPin className="mt-1 h-7 w-7 shrink-0 text-[#1BB5A6]" aria-hidden />
              <div>
                <p className="text-lg font-bold text-[#0B1F3A]">Our location</p>
                <p className="mt-1 text-base leading-7 text-[#5b6676] sm:text-xl sm:leading-8">
                  Nairobi, Kenya
                  <br />
                  Office address to be confirmed.
                </p>
              </div>
            </li>
            <li className="flex gap-5">
              <Clock className="mt-1 h-7 w-7 shrink-0 text-[#1BB5A6]" aria-hidden />
              <div>
                <p className="text-lg font-bold text-[#0B1F3A]">Connect with our team</p>
                <p className="mt-1 text-base leading-7 text-[#5b6676] sm:text-xl sm:leading-8">
                  WhatsApp: +254 722 100 312
                  <br />
                  Business hours to be confirmed.
                </p>
              </div>
            </li>
          </ul>

          <p className="mt-8 break-words text-base text-[#5b6676] sm:mt-12">
            For careers and candidate enquiries, visit our{" "}
            <Link href="/careers" className="font-semibold text-[#1BB5A6] hover:underline">
              Careers
            </Link>{" "}
            page.
          </p>
        </div>

        {/* Form card */}
        <div
          id="enquiry-form"
          className="scroll-mt-6 rounded-md border border-slate-200 bg-white p-4 sm:p-8 md:p-12"
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl md:text-4xl">Tell us about your business.</h2>
          <p className="mt-4 text-base text-[#5b6676]">
            Online submissions are not connected yet. You can contact us directly at {EMAIL}.
          </p>

          {reviewing ? (
            <div className="mt-10">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">Review your enquiry</h3>
              <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {[
                  ["Full name", values.fullName],
                  ["Work email", values.email],
                  ["Company", values.company],
                  ["Phone number", values.phone || "Not provided"],
                  ["Enquiry type", enquiryLabel],
                  ["Service of interest", serviceLabel],
                  ["How can we help?", values.message],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr]">
                    <dt className="font-semibold text-[#0B1F3A]">{k}</dt>
                    <dd className="whitespace-pre-line text-[#5b6676]">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm text-[#5b6676]">
                Your enquiry isn’t sent until you send the email. The button opens a draft in your email app.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={mailto}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-sm bg-[#D4A24C] px-5 py-4 text-base font-semibold text-[#0B1F3A] hover:bg-[#c4923d] sm:w-auto sm:px-7 sm:text-lg"
                >
                  Send by email <ArrowRight className="h-5 w-5" aria-hidden />
                </a>
                <button
                  type="button"
                  onClick={() => setReviewing(false)}
                  className="min-h-11 w-full rounded-sm border border-slate-300 px-5 py-4 text-base font-semibold text-[#0B1F3A] hover:border-[#1BB5A6] sm:w-auto sm:px-7 sm:text-lg"
                >
                  Edit enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-10 space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field label="Full name" required>
                  <input required value={values.fullName} onChange={set("fullName")} placeholder="Your full name" className={inputClass} />
                </Field>
                <Field label="Work email" required>
                  <input required type="email" value={values.email} onChange={set("email")} placeholder="you@company.com" className={inputClass} />
                </Field>
                <Field label="Company" required>
                  <input required value={values.company} onChange={set("company")} placeholder="Company name" className={inputClass} />
                </Field>
                <Field label="Phone number">
                  <input type="tel" value={values.phone} onChange={set("phone")} placeholder="Include country code" className={inputClass} />
                </Field>
              </div>

              <Field label="Enquiry type" required>
                <select required value={values.enquiry} onChange={set("enquiry")} className={inputClass}>
                  <option value="">Select enquiry type</option>
                  {enquiryTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </Field>

              <Field label="Service of interest">
                <select value={values.service} onChange={set("service")} className={inputClass}>
                  <option value="">Choose a service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.title}</option>
                  ))}
                  <option value="undecided">Not sure yet</option>
                </select>
              </Field>

              <Field label="How can we help?" required>
                <textarea
                  required
                  rows={5}
                  value={values.message}
                  onChange={set("message")}
                  placeholder="Tell us about your requirements and goals..."
                  className={inputClass}
                />
              </Field>

              <label className="flex items-start gap-3 text-base text-[#5b6676]">
                <input type="checkbox" required className="mt-1 h-5 w-5 accent-[#1BB5A6]" />
                <span>
                  I agree to the{" "}
                  <Link href="/privacy-policy" className="text-[#1BB5A6] underline">
                    Privacy Policy
                  </Link>{" "}
                  and consent to being contacted about my enquiry.
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-sm bg-[#D4A24C] px-5 py-4 text-base font-semibold text-[#0B1F3A] hover:bg-[#c4923d] sm:w-auto sm:px-7 sm:text-lg"
              >
                Review Enquiry <ArrowRight className="h-5 w-5" aria-hidden />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}