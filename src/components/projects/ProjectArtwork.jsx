import { ArrowUpRight } from "lucide-react";

function ProjectArtwork({ index, image }) {
  const artworkStyle = ["marvel", "pasta", "shop"][index];

  return (
    <div
      className={`project-art project-art-${artworkStyle} relative min-h-64 overflow-hidden rounded-2xl`}
      aria-hidden="true"
    >
      {image ? (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-black/45" />
        </>
      ) : (
        <div className="absolute inset-0 bg-linear-to-br from-(--color-art-overlay-start) to-(--color-art-overlay-end)" />
      )}
      <div className="absolute left-5 right-5 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-(--color-art-muted)">
        <span className="rounded-xl border border-(--color-art-line) bg-(--color-art-glass) px-1.5 py-1 backdrop-blur-md">
          Selected work
        </span>
        <span className="rounded-xl border border-(--color-art-line) bg-(--color-art-glass) px-1.5 py-1 backdrop-blur-md">
          0{index + 1} / 03
        </span>
      </div>

      {!image && index === 0 && (
        <>
          <div className="absolute -right-8 top-12 h-52 w-52 rounded-full border border-(--color-art-line)" />
          <div className="absolute -right-1 top-20 h-40 w-40 rounded-full border border-(--color-art-line-soft)" />
          <div className="absolute bottom-8 left-7 font-display text-5xl font-black leading-[0.88] tracking-tight text-(--color-art-foreground) sm:text-6xl">
            MARVEL
            <span className="mt-2 block font-mono text-[10px] font-medium tracking-[0.24em] text-(--color-art-muted)">
              A WORLD IN MOTION
            </span>
          </div>
          <div className="absolute right-8 top-24 flex h-24 w-24 rotate-12 items-center justify-center rounded-full border border-(--color-art-line) bg-(--color-art-glass) font-display text-[10px] font-bold uppercase tracking-[0.15em] text-(--color-art-foreground) backdrop-blur-md">
            In motion
          </div>
        </>
      )}

      {!image && index === 1 && (
        <>
          <div className="absolute right-9 top-16 h-40 w-40 rounded-full border-14p border-(--color-art-line) shadow-(--shadow-art-inset)" />
          <div className="absolute right-[4.3rem] top-[6.3rem] h-28 w-28 rounded-full border border-(--color-art-foreground)" />
          <div className="absolute bottom-8 left-7 font-display text-5xl font-black leading-[0.85] tracking-tight text-(--color-art-foreground) sm:text-6xl">
            PASTA
            <span className="mt-1 block text-3xl font-semibold italic sm:text-4xl">
              MANIAC
            </span>
          </div>
          <span className="absolute right-8 bottom-8 font-mono text-[10px] uppercase tracking-[0.2em] text-(--color-art-muted)">
            Freshly made / 01
          </span>
        </>
      )}

      {!image && index === 2 && (
        <div className="absolute inset-x-7 bottom-7 top-16 -rotate-3deg rounded-xl border border-(--color-art-foreground) bg-(--color-project-window) p-4 shadow-(--shadow-art)">
          <div className="mb-4 flex items-center justify-between border-b border-(--color-project-ink)/10 pb-3">
            <span className="font-display text-sm font-bold text-(--color-project-ink)">
              shop.co
            </span>
            <span className="rounded-full bg-(--color-project-ink) px-3 py-1 text-[9px] font-semibold text-(--color-project-window)">
              NEW DROP
            </span>
          </div>
          <div className="grid h-[calc(100%-2.5rem)] grid-cols-3 gap-2">
            <div className="rounded-lg bg-(--color-project-tile-one)" />
            <div className="rounded-lg bg-(--color-project-tile-two)" />
            <div className="rounded-lg bg-(--color-project-tile-three)" />
          </div>
        </div>
      )}

      <div className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-(--color-art-line) bg-(--color-art-glass) text-(--color-art-foreground) backdrop-blur-md">
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </div>
  );
}

export default ProjectArtwork;
