import Image from "next/image";
import Link from "next/link";
import type { WarehousePhoto } from "@/lib/photos";

interface WarehouseGalleryProps {
  photos: WarehousePhoto[];
  /** Shows a link to the full gallery on the services page. */
  showAllLink?: boolean;
}

export default function WarehouseGallery({
  photos,
  showAllLink = false,
}: WarehouseGalleryProps) {
  return (
    <section id="photos" className="section scroll-mt-20 bg-[#F7F7F8]">
      <div className="shell">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
            Photos
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            Inside our warehouse in SITE, Karachi
          </h2>
          <p className="mt-4 lead">
            Real photos of our covered shed, open yard and cargo handling.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {photos.map((photo, index) => {
            // With an odd count, a wide first photo keeps the grid free of gaps.
            const wide = photos.length % 2 === 1 && index === 0;
            return (
              <li key={photo.src} className={wide ? "col-span-2" : undefined}>
                <figure
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-line ${
                    wide ? "lg:aspect-auto lg:h-full" : ""
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      wide
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-10 text-xs font-medium leading-snug text-white sm:px-4 sm:text-sm">
                    {photo.caption}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        {showAllLink && (
          <Link href="/services#photos" className="btn-outline mt-8">
            See all warehouse photos
          </Link>
        )}
      </div>
    </section>
  );
}
