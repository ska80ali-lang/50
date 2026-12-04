import type { BonusPreview as Kind } from "@/lib/content";

/** Illustrative, text-light CSS previews of each bonus resource (not real page scans). */
export function BonusPreview({ kind }: { kind: Kind }) {
  return (
    <div className="relative mx-auto h-full w-[82%] max-w-[260px]">
      {/* back sheet */}
      <div className="absolute inset-0 translate-x-3 translate-y-2 rotate-[4deg] rounded-lg bg-white/70 shadow-sm" />
      <div className="absolute inset-0 flex flex-col overflow-hidden rounded-lg bg-white p-3.5 shadow-[0_12px_30px_-12px_rgb(16_26_44_/_0.35)] transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
        <Body kind={kind} />
      </div>
    </div>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2.5 flex items-center justify-between border-b border-line pb-2">
      <span className="truncate text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-navy">{children}</span>
      <span className="ml-2 h-1.5 w-6 shrink-0 rounded-full bg-gold" />
    </div>
  );
}

function Line({ w = "w-full", tone = "bg-line" }: { w?: string; tone?: string }) {
  return <span className={`block h-1.5 rounded-full ${tone} ${w}`} />;
}

function Field({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-[46%] shrink-0 whitespace-nowrap text-[0.55rem] font-bold text-slate">{label}</span>
      <span className="h-px flex-1 border-b border-dashed border-slate/30" />
    </div>
  );
}

function Body({ kind }: { kind: Kind }) {
  switch (kind) {
    case "cheatsheet":
      return (
        <>
          <Title>50 techniques at a glance</Title>
          <div className="grid flex-1 grid-cols-5 gap-1">
            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className={`rounded-[3px] ${
                  [0, 7, 13, 19, 21].includes(i) ? "bg-royal" : i % 6 === 0 ? "bg-gold/70" : "bg-sky"
                }`}
              />
            ))}
          </div>
        </>
      );
    case "formula":
      return (
        <>
          <Title>Formula memory sheet</Title>
          <div className="mb-2 rounded bg-sky px-2 py-1.5 text-center font-serif text-[0.8rem] italic text-navy">
            ƒ ( x ) = ______
          </div>
          <div className="flex flex-1 flex-col justify-between">
            {["What it calculates", "Variables & units", "When to use it", "Derivation", "Closed-book recall"].map((l) => (
              <Field key={l} label={l} />
            ))}
          </div>
        </>
      );
    case "datefact":
      return (
        <>
          <Title>Date &amp; fact memory sheet</Title>
          <div className="mb-2 flex gap-1.5">
            {["Date / Year", "Person / Place"].map((l) => (
              <span key={l} className="flex-1 rounded border border-line px-1.5 py-1 text-[0.52rem] font-bold text-slate">
                {l}
              </span>
            ))}
          </div>
          <div className="flex flex-1 flex-col justify-between">
            {["Why it matters", "Memory cue", "Reverse recall", "Look-alike facts"].map((l) => (
              <Field key={l} label={l} />
            ))}
          </div>
        </>
      );
    case "questions":
      return (
        <>
          <Title>Question generator</Title>
          <div className="flex flex-1 flex-col justify-between">
            {["Definition", "Compare", "Cause & effect", "Sequence"].map((t, i) => (
              <div key={t} className="flex items-center gap-1.5">
                <span className="text-[0.55rem] font-extrabold text-royal">Q{i + 1}</span>
                <span className="rounded bg-sky px-1 py-0.5 text-[0.5rem] font-bold text-navy">{t}</span>
                <Line w="flex-1" />
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded bg-navy px-2 py-1 text-[0.55rem] font-bold text-white">
            Recall score <span className="text-gold">__ / __</span>
          </div>
        </>
      );
    case "calendar": {
      const hits = [1, 3, 7, 15, 30];
      return (
        <>
          <Title>30-day revision calendar</Title>
          <div className="grid flex-1 grid-cols-6 gap-1">
            {Array.from({ length: 30 }).map((_, i) => {
              const d = i + 1;
              const hit = hits.includes(d);
              return (
                <span
                  key={d}
                  className={`grid place-items-center rounded-[3px] text-[0.5rem] font-bold ${
                    hit ? "bg-royal text-white" : "bg-sky-2 text-slate/60"
                  }`}
                >
                  {d}
                </span>
              );
            })}
          </div>
        </>
      );
    }
    case "emergency":
      return (
        <>
          <Title>Emergency revision plan</Title>
          <div className="relative flex flex-1 flex-col justify-between pl-3">
            <span className="absolute bottom-1 left-[3px] top-1 w-px bg-line" />
            {["7 days", "3 days", "1 day", "3 hours", "10 minutes"].map((t, i) => (
              <div key={t} className="relative flex items-center gap-2">
                <span className={`absolute -left-3 size-[7px] rounded-full ${i === 4 ? "bg-gold" : "bg-royal"}`} />
                <span className="w-14 text-[0.55rem] font-extrabold text-navy">{t}</span>
                <Line w="flex-1" />
              </div>
            ))}
          </div>
        </>
      );
  }
}
