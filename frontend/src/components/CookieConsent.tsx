"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const KEY = "steerlink-cookie-consent";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months

type Choices = { preferences: boolean; analytics: boolean; marketing: boolean };

const none: Choices = { preferences: false, analytics: false, marketing: false };
const all: Choices = { preferences: true, analytics: true, marketing: true };
const subscribeToMount = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const optional: { key: keyof Choices; title: string; text: string }[] = [
  { key: "preferences", title: "Preferences", text: "Remember settings you choose, such as language or region." },
  { key: "analytics", title: "Analytics", text: "Help us understand how the website is used so we can improve it." },
  { key: "marketing", title: "Marketing", text: "Measure our campaigns and show more relevant information about our services." },
];

function readSavedChoices(): Choices | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Choices & { savedAt: number };
    if (Date.now() - saved.savedAt >= MAX_AGE_MS) return null;

    return {
      preferences: saved.preferences,
      analytics: saved.analytics,
      marketing: saved.marketing,
    };
  } catch {
    return null;
  }
}

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className="relative h-11 w-12 shrink-0"
    >
      <span
        className={`absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 rounded-full transition ${on ? "bg-[#1BB5A6]" : "bg-slate-300"}`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-6" : "left-1"}`}
        />
      </span>
    </button>
  );
}

export default function CookieConsent() {
  const [savedChoices] = useState(readSavedChoices);
  const ready = useSyncExternalStore(
    subscribeToMount,
    getClientSnapshot,
    getServerSnapshot
  );
  const [hasChoice, setHasChoice] = useState(savedChoices !== null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Choices>(savedChoices ?? none);

  useEffect(() => {
    const openSettings = () => setOpen(true);
    window.addEventListener("open-cookie-settings", openSettings);
    return () => window.removeEventListener("open-cookie-settings", openSettings);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const save = useCallback((choices: Choices) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...choices, savedAt: Date.now() }));
    } catch {
      /* ignore */
    }
    setDraft(choices);
    setHasChoice(true);
    setOpen(false);
    // Other scripts (analytics, etc.) can listen for this event
    window.dispatchEvent(new CustomEvent("steerlink:consent", { detail: choices }));
  }, []);

  if (!ready) return null;

  const btnBase = "min-h-11 w-full rounded-sm px-4 py-3 text-sm font-semibold transition sm:w-auto sm:px-5";

  return (
    <>
      {/* Banner */}
      {!hasChoice && !open && (
        <div
          role="region"
          aria-label="Cookie notice"
          className="fixed bottom-20 left-4 right-4 z-[60] max-h-[calc(100vh-6rem)] max-w-xl overflow-y-auto rounded-md border border-slate-200 bg-white p-4 shadow-2xl sm:bottom-4 sm:right-auto sm:p-6"
        >
          <p className="text-lg font-bold text-[#0B1F3A]">We value your privacy</p>
          <p className="mt-2 text-sm leading-6 text-[#5b6676]">
            We use cookies to make our website work and, with your consent, to understand how it is used and
            improve it. Read our{" "}
            <Link href="/cookie-policy" className="font-semibold text-[#1BB5A6] underline">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-3">
            <button onClick={() => save(all)} className={`${btnBase} bg-[#D4A24C] text-[#0B1F3A] hover:bg-[#c4923d]`}>
              Accept all
            </button>
            <button onClick={() => save(none)} className={`${btnBase} border border-slate-300 text-[#0B1F3A] hover:border-[#1BB5A6]`}>
              Reject non-essential
            </button>
            <button onClick={() => setOpen(true)} className={`${btnBase} text-[#0B1F3A] underline hover:text-[#1BB5A6]`}>
              Manage settings
            </button>
          </div>
        </div>
      )}

      {/* Settings dialog */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#071a2f]/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-title"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-md bg-white p-4 shadow-2xl sm:p-8">
            <h2 id="cookie-title" className="text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
              Cookie settings
            </h2>
            <p className="mt-3 text-base leading-7 text-[#5b6676]">
              Choose which cookies we may use. You can change this at any time. See our{" "}
              <Link href="/cookie-policy" className="font-semibold text-[#1BB5A6] underline">
                Cookie Policy
              </Link>{" "}
              for details.
            </p>

            <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              <li className="flex items-start justify-between gap-4 py-5 sm:gap-6">
                <div>
                  <p className="font-bold text-[#0B1F3A]">Strictly necessary</p>
                  <p className="mt-1 text-sm leading-6 text-[#5b6676]">
                    Needed for the website to work and to remember your choices. These are always on.
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-[#1BB5A6]">Always on</span>
              </li>
              {optional.map((c) => (
                <li key={c.key} className="flex items-start justify-between gap-4 py-5 sm:gap-6">
                  <div>
                    <p className="font-bold text-[#0B1F3A]">{c.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[#5b6676]">{c.text}</p>
                  </div>
                  <Switch
                    on={draft[c.key]}
                    onChange={(v) => setDraft((d) => ({ ...d, [c.key]: v }))}
                    label={`${c.title} cookies`}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => save(draft)} className={`${btnBase} bg-[#D4A24C] text-[#0B1F3A] hover:bg-[#c4923d]`}>
                Save preferences
              </button>
              <button onClick={() => save(all)} className={`${btnBase} bg-[#1BB5A6] text-white hover:bg-[#16a093]`}>
                Accept all
              </button>
              <button onClick={() => save(none)} className={`${btnBase} border border-slate-300 text-[#0B1F3A] hover:border-[#1BB5A6]`}>
                Reject non-essential
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}