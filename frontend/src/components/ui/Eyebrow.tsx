export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-0.5 w-9 bg-[#D4A24C]" aria-hidden />
      <span className="text-sm font-semibold uppercase tracking-wide text-[#1BB5A6]">{children}</span>
    </div>
  );
}