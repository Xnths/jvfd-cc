import Image from "next/image";
import type { LandingImage } from "@/content/service-landings";
import { Editable } from "@/edit/Editable";

/** Captioned illustration for static content pages (copies live in public/avaliacao/ and public/servicos/). */
export function Illustration({ image, k, className = "", priority = false }: { image: LandingImage; k: string; className?: string; priority?: boolean }) {
    // Square/portrait pictures would fill the whole column on desktop: keep them narrower.
    const narrow = image.height >= image.width * 0.9 ? "mx-auto max-w-md" : "";
    return (
        <figure className={`${narrow} ${className}`}>
            <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 768px) 100vw, 768px"
                preload={priority}
                className="w-full h-auto rounded-2xl shadow-md"
            />
            {image.caption && (
                <figcaption className="mt-2 text-sm md:text-xs text-slate-500">
                    <Editable k={`${k}_caption`}>{image.caption}</Editable>
                </figcaption>
            )}
        </figure>
    );
}
