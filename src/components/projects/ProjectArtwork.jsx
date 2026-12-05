import { ArrowUpRight } from "lucide-react";

function ProjectArtwork({ index, image, total }) {
  return (
    <div
      className="project-art relative aspect-video overflow-hidden rounded-2xl bg-(--color-page)"
      aria-hidden="true"
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain"
      />
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-(--color-art-muted) sm:left-5 sm:right-5 sm:top-5 sm:text-[10px] sm:tracking-[0.2em]">
        <span className="rounded-lg border border-white/30 bg-black/55 px-1.5 py-1 text-white backdrop-blur-md sm:rounded-xl">
          Selected work
        </span>
        <span className="rounded-lg border border-white/30 bg-black/55 px-1.5 py-1 text-white backdrop-blur-md sm:rounded-xl">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-md sm:bottom-5 sm:right-5 sm:h-10 sm:w-10">
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </div>
  );
}

export default ProjectArtwork;
