import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

/**
 * 3D book. Uses the real cover from siteConfig.images.productCover when
 * provided; otherwise renders a designed CSS cover (no image request).
 */
export function BookMockup({
  className = "w-[250px] sm:w-[300px] lg:w-[340px]",
  float = true,
  priority = false,
}: {
  className?: string;
  float?: boolean;
  priority?: boolean;
}) {
  const { productCover: cover, coverIsMockup, coverSize, productCoverAlt } = siteConfig.images;

  // The supplied cover is already a finished 3D book: show it as-is.
  if (cover && coverIsMockup) {
    return (
      <div className={className}>
        <div className={float ? "motion-safe:animate-float" : ""}>
          <Image
            src={cover}
            alt={productCoverAlt}
            width={coverSize.width}
            height={coverSize.height}
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 280px, 220px"
            quality={90}
            priority={priority}
            className="h-auto w-full drop-shadow-[0_28px_30px_rgb(16_26_44_/_0.35)]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`book-scene ${className}`}>
      <div className={float ? "motion-safe:animate-float" : ""}>
        <div className="book">
          <div className="book-pages" />
          <div className="book-cover aspect-[3/4]">
            {cover ? (
              <Image
                src={cover}
                alt={siteConfig.images.productCoverAlt}
                fill
                sizes="(min-width: 1024px) 340px, 300px"
                className="object-cover"
                priority={priority}
              />
            ) : (
              <CssCover />
            )}
          </div>
        </div>
        <div className="book-shadow" />
      </div>
    </div>
  );
}

function CssCover() {
  const steps = ["Understand", "Chunk", "Connect", "Visualize", "Retrieve", "Space", "Test"];
  return (
    <div
      role="img"
      aria-label="Cover illustration: 50 Memory Techniques Every Student Should Know — The Student’s Memory Mastery Guide"
      className="absolute inset-0 flex flex-col bg-navy text-white"
      style={{
        background:
          "radial-gradient(120% 70% at 100% 0%, #2457d6 0%, transparent 55%), radial-gradient(90% 60% at 0% 100%, #1f2f4d 0%, transparent 70%), #101a2c",
      }}
    >
      <div className="absolute inset-0 bg-dots-dark opacity-70" />
      <div className="relative flex h-full flex-col px-[8cqw] pb-[7cqw] pt-[8cqw]">
        <p className="text-[3.3cqw] font-bold uppercase tracking-[0.2em] text-white/70">
          The Student’s Memory Mastery Guide
        </p>
        <div className="mt-[5cqw] leading-[0.82]">
          <span className="block text-[34cqw] font-extrabold tracking-[-0.06em] text-gold">50</span>
          <span className="mt-[2cqw] block text-[10.6cqw] font-extrabold uppercase tracking-[-0.02em]">
            Memory
          </span>
          <span className="block text-[10.6cqw] font-extrabold uppercase tracking-[-0.02em]">
            Techniques
          </span>
        </div>
        <p className="mt-[3.5cqw] text-[4.6cqw] font-semibold text-white/85">
          Every Student Should Know
        </p>

        <div className="mt-auto">
          <div className="flex items-center">
            {steps.map((s, i) => (
              <span key={s} className="flex flex-1 items-center last:flex-none">
                <span
                  className={`grid size-[5.4cqw] shrink-0 place-items-center rounded-full text-[2.8cqw] font-extrabold ${i === 4 ? "bg-gold text-navy" : "bg-white/15 text-white"}`}
                >
                  {i + 1}
                </span>
                {i < steps.length - 1 && <span className="h-px flex-1 bg-white/30" />}
              </span>
            ))}
          </div>
          <p className="mt-[2.5cqw] text-[2.7cqw] font-semibold uppercase tracking-[0.12em] text-white/60">
            Understand → Retrieve → Test
          </p>
          <div className="mt-[4.5cqw] flex items-center justify-between border-t border-white/15 pt-[3.5cqw]">
            <span className="text-[3.4cqw] font-bold uppercase tracking-[0.1em]">486 Pages</span>
            <span className="rounded-full bg-gold px-[2.6cqw] py-[0.8cqw] text-[3cqw] font-extrabold uppercase tracking-[0.06em] text-navy">
              + 6 Bonus Tools
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
