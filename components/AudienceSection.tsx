import { Atom, BookOpen, GraduationCap, Landmark, Stethoscope, Users, type LucideIcon } from "lucide-react";
import { audiences, type AudienceIcon } from "@/lib/content";

const icons: Record<AudienceIcon, LucideIcon> = {
  school: GraduationCap,
  book: BookOpen,
  atom: Atom,
  stethoscope: Stethoscope,
  landmark: Landmark,
  users: Users,
};

export function AudienceSection() {
  return (
    <section aria-labelledby="audience-title" className="bg-sky-2 py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow" data-reveal>Who it’s for</p>
          <h2 id="audience-title" className="section-title mt-3" data-reveal>
            Made for students who have a lot to remember
          </h2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = icons[a.icon];
            return (
              <li
                key={a.title}
                data-reveal
                style={{ ["--d" as string]: i % 3 }}
                className="card flex gap-4 p-5 sm:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy text-gold">
                  <Icon className="size-[22px]" aria-hidden />
                </span>
                <div>
                  <h3 className="text-[1.08rem] font-bold text-navy">{a.title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-slate">{a.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p data-reveal className="mt-6 text-sm text-slate">
          An independent study guide — not an official board, coaching or exam-body publication.
        </p>
      </div>
    </section>
  );
}
