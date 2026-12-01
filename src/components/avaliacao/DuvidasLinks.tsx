import Link from "next/link";
import { DUVIDAS_HUB, DUVIDAS_PATH, duvidaPath, duvidas } from "@/content/avaliacao-duvidas";
import { Editable } from "@/edit/Editable";

/** "Dúvidas antes de começar": one card per question page (condition pages and the dúvidas pages). */
export function DuvidasLinks({ exclude, className = "" }: { exclude?: string; className?: string }) {
    const list = duvidas.filter((d) => d.slug !== exclude);
    return (
        <nav className={`py-12 px-4 ${className}`} aria-label={DUVIDAS_HUB.blockTitle}>
            <div className="container mx-auto max-w-3xl">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-5">
                    <Editable k="avaliacao.duvidas.block_title">{DUVIDAS_HUB.blockTitle}</Editable>
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((d) => (
                        <li key={d.slug} className="relative rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-md">
                            <Link href={duvidaPath(d.slug)} className="font-semibold text-slate-900 after:absolute after:inset-0">
                                {d.card.title}
                            </Link>
                            <p className="mt-1 text-sm text-slate-600 leading-relaxed">{d.card.description}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 text-base md:text-sm">
                    <Link href={DUVIDAS_PATH} className="inline-block py-2 font-semibold text-green-700 underline">Todas as dúvidas sobre a avaliação</Link>
                </p>
            </div>
        </nav>
    );
}
