import { Expand } from 'lucide-react';
import { MemoryPhoto } from '../data/memories';
import { UprightPhoto } from './UprightPhoto';

interface GallerySectionProps {
  photos: readonly MemoryPhoto[];
  onSelectPhoto: (index: number) => void;
}

export function GallerySection({ photos, onSelectPhoto }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#E8C170] uppercase">
            Photo Gallery
          </p>
          <h2 className="font-display mt-2 text-balance text-4xl font-medium tracking-tight text-[#FBF7F2] sm:text-5xl">
            Moments of you I never tire of
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#CFC7BC]">
          Five favorite snapshots from our days. Select any portrait to view it up close.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-12">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectPhoto(index)}
            aria-label={`View photo: ${photo.title}`}
            className={`group glass-tile flex flex-col overflow-hidden rounded-[1.6rem] p-3 text-left transition-all duration-300 hover:border-white/28 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170] ${
              index === 0
                ? 'md:col-span-7'
                : index === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-4'
            }`}
          >
            <div
              className={`relative w-full overflow-hidden rounded-[1.15rem] ${
                index < 2 ? 'aspect-[16/10] md:h-[310px] md:aspect-auto' : 'aspect-[16/10]'
              }`}
            >
              <UprightPhoto
                src={photo.src}
                alt={photo.alt}
                focalX={photo.focalX}
                hoverZoom
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B16]/75 via-[#080B16]/12 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0A0E1C]/55 text-[#F7F3EE] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-1.5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#CFC7BC]">
                  <span>{photo.dayLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>0{index + 1} / 0{photos.length}</span>
                </div>
                <h3 className="font-display mt-1.5 text-2xl font-medium text-[#FBF7F2]">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#D5CDC2]">
                  {photo.note}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
