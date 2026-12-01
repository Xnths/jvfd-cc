import Link from "next/link";
import { WhatsappCtaButton } from "@/components/WhatsappCta";
import { Editable } from "@/edit/Editable";
import type { KbService } from "@/content/kb-seo";
import { DUVIDAS_PATH } from "@/content/avaliacao-duvidas";
import { LANDING_THEMES, type LandingTheme } from "@/lib/service-themes";

const THEME: Record<KbService["key"], LandingTheme> = { avaliacao: "green", psicoterapia: "teal", lgbtqia: "violet", plantao: "green" };

/** Next step at the end of every glossary term and answered question: exact-anchor link to the service + WhatsApp. */
export function KnowledgeCta({ service }: { service: KbService }) {
    const t = LANDING_THEMES[THEME[service.key]];
    const k = (f: string) => `kb.cta.${service.key}.${f}`;
    return (
        <aside className={`mt-12 rounded-2xl border ${t.line} ${t.soft} p-6 md:p-8`} aria-label="Próximo passo">
            <Editable as="h2" k={k("title")} className="font-serif text-2xl font-semibold text-slate-900 mb-3">{service.title}</Editable>
            <Editable as="p" k={k("text")} multiline className="text-base leading-relaxed text-slate-700 mb-4">{service.text}</Editable>
            <p className="mb-4 text-base text-slate-700">
                Saiba mais sobre{" "}
                <Link href={service.href} className="font-semibold text-green-800 underline">{service.anchor}</Link>
                {service.more?.length ? (
                    <>
                        {" "}e veja também:{" "}
                        {service.more.map((m, i) => (
                            <span key={m.href}>
                                {i > 0 ? " · " : ""}
                                <Link href={m.href} className="font-semibold text-green-800 underline">{m.label}</Link>
                            </span>
                        ))}
                    </>
                ) : null}
                .
            </p>
            {service.key === "avaliacao" && (
                <p className="mb-4 text-base text-slate-700">
                    Recebeu um encaminhamento ou tem receio do resultado? Veja as{" "}
                    <Link href={DUVIDAS_PATH} className="font-semibold text-green-800 underline">dúvidas antes da avaliação</Link>.
                </p>
            )}
            <ul className="mb-6 flex flex-wrap gap-2 text-sm text-slate-700">
                {service.facts.map((f) => (
                    <li key={f} className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 border border-slate-200">
                        <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} aria-hidden />
                        {f}
                    </li>
                ))}
            </ul>
            <WhatsappCtaButton message={service.message} source={service.source} textKey={k("button")} text={service.button} btnClass={t.cta} size="responsive" />
        </aside>
    );
}
