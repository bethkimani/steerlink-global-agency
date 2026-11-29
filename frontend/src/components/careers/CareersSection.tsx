"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Briefcase, Upload } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { jobs, departments, locations } from "@/lib/jobs";

const EMAIL = "info@steerlinkcx.com";

const inputClass =
  "mt-3 min-w-0 w-full rounded-sm border border-slate-200 bg-[#F4F7FB] px-4 py-4 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1BB5A6] focus:outline-none focus:ring-2 focus:ring-[#1BB5A6]/30 sm:px-5 sm:text-lg";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-base font-semibold text-[#0B1F3A]">
      {label}
      {children}
    </label>
  );
}

export default function CareersSection() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("all");
  const [location, setLocation] = useState("all");
  const [showCv, setShowCv] = useState(false);
  const [cv, setCv] = useState({ name: "", email: "", phone: "", area: "", note: "" });

  const filtered = jobs.filter(
    (j) =>
      (department === "all" || j.department === department) &&
      (location === "all" || j.location === location) &&
      j.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  const onCvSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      `Name: ${cv.name}`,
      `Email: ${cv.email}`,
      `Phone: ${cv.phone || "Not provided"}`,
      `Area of interest: ${cv.area || "Not specified"}`,
      "",
      cv.note,
      "",
      "(Please attach your CV to this email.)",
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      "CV for future consideration"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="bg-white py-12 sm:py-16 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
        <Eyebrow>Opportunities</Eyebrow>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">Your next chapter.</h2>

        {/* Filters */}
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-[2fr_1fr_1fr] md:gap-6">
          <Field label="Search opportunities">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by job title..."
              className={inputClass}
            />
          </Field>
          <Field label="Department">
            <select value={department} onChange={(e) => setDepartment(e.target.value)} className={inputClass}>
              <option value="all">All departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </Field>
          <Field label="Location">
            <select value={location} onChange={(e) => setLocation(e.target.value)} className={inputClass}>
              <option value="all">All locations</option>
              {locations.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </Field>
        </div>

        {/* Results */}
        <div className="mt-12 border-t border-slate-200">
          {filtered.length > 0 ? (
            <ul className="divide-y divide-slate-200">
              {filtered.map((job) => (
                <li key={job.id} className="flex flex-col gap-2 py-8 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-[#0B1F3A]">{job.title}</h3>
                    <p className="mt-2 text-lg text-[#5b6676]">{job.summary}</p>
                  </div>
                  <p className="break-words text-base font-semibold text-[#1BB5A6] sm:text-lg">
                    {job.department} · {job.location} · {job.type}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center py-12 text-center sm:py-20">
              <Briefcase className="h-12 w-12 text-[#1BB5A6]" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 text-2xl font-bold text-[#0B1F3A] sm:text-3xl">No matching opportunities</h3>
              <p className="mt-4 text-base text-[#5b6676] sm:text-lg">
                We only list confirmed openings. Check back for future opportunities.
              </p>
            </div>
          )}
        </div>

        {/* Stay connected */}
        <div className="mx-auto mt-4 max-w-[1000px] border-t border-slate-200 pt-12 sm:pt-20">
          <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl md:text-5xl lg:text-6xl">
            Stay connected to future possibilities.
          </h2>
          <p className="mt-6 max-w-[760px] break-words text-base leading-7 text-[#5b6676] sm:mt-10 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
            Interested in joining our team? Prepare your details below or email {EMAIL}. Online CV
            submissions are not connected yet.
          </p>

          <button
            type="button"
            onClick={() => setShowCv((s) => !s)}
            aria-expanded={showCv}
            className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-sm bg-[#1BB5A6] px-5 py-4 text-base font-semibold text-white hover:bg-[#16a093] sm:mt-10 sm:w-auto sm:px-7 sm:text-lg"
          >
            <Upload className="h-5 w-5" aria-hidden />
            Prepare your CV details
          </button>

          {showCv && (
            <form onSubmit={onCvSubmit} className="mt-10 space-y-6 rounded-md border border-slate-200 bg-white p-4 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Full name *">
                  <input required value={cv.name} onChange={(e) => setCv({ ...cv, name: e.target.value })} className={inputClass} />
                </Field>
                <Field label="Email *">
                  <input required type="email" value={cv.email} onChange={(e) => setCv({ ...cv, email: e.target.value })} className={inputClass} />
                </Field>
                <Field label="Phone number">
                  <input type="tel" value={cv.phone} onChange={(e) => setCv({ ...cv, phone: e.target.value })} placeholder="Include country code" className={inputClass} />
                </Field>
                <Field label="Area of interest">
                  <select value={cv.area} onChange={(e) => setCv({ ...cv, area: e.target.value })} className={inputClass}>
                    <option value="">Choose an area</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="About you">
                <textarea rows={4} value={cv.note} onChange={(e) => setCv({ ...cv, note: e.target.value })} placeholder="Your skills, experience and the kind of role you’re looking for..." className={inputClass} />
              </Field>
              <p className="text-sm text-[#5b6676]">
                This opens an email draft to {EMAIL}. Attach your CV before sending. We do not guarantee employment.
              </p>
              <button type="submit" className="min-h-11 w-full rounded-sm bg-[#D4A24C] px-5 py-4 text-base font-semibold text-[#0B1F3A] hover:bg-[#c4923d] sm:w-auto sm:px-7 sm:text-lg">
                Open email draft
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}