import Link from "next/link";
import { Contact } from "@/components/Contact";
import { CredentialBand } from "@/components/CredentialBand";
import { Footer } from "@/components/Footer";
import { FaqAccordion } from "@/components/AvaliacaoBlocks";
import { WhatsappCtaButton } from "@/components/WhatsappCta";
import { Editable } from "@/edit/Editable";
import { Illustration } from "@/components/Illustration";
import {
    CONTRACT_CHECKS,
    FROM_JOAO,
    LAW_BLOCK,
    REEMBOLSO_CHECKED,
    REEMBOLSO_FAQ,
    REEMBOLSO_IMAGE,
    REEMBOLSO_PATH,
    REEMBOLSO_SOURCE,
    REEMBOLSO_WHATSAPP_MESSAGE,
    operadoraPath,
    operadoras,
    type Operadora,
} from "@/content/reembolso";
import { LANDING_THEMES } from "@/lib/service-themes";

const t = LANDING_THEMES.stone;

function H2({ children, id }: { children: React.ReactNode; id?: string }) {
    return <h2 id={id} className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-5">{children}</h2>;
}

function Dots({ items }: { items: string[] }) {
    return (
        <ul className="space-y-3">
            {items.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 leading-relaxed">
                    <span className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 ${t.dot}`} aria-hidden />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

/** One insurer's reimbursement guide (server component). */
export function ReembolsoGuide({ o }: { o: Operadora }) {
    const k = (f: string) => `reembolso.${o.slug}.${f}`;
    const cta = (marker?: string) => (
        <WhatsappCtaButton message={REEMBOLSO_WHATSAPP_MESSAGE} source={REEMBOLSO_SOURCE} textKey="reembolso.cta" text="Tirar dúvidas pelo WhatsApp" btnClass={t.cta} size="responsive" marker={marker} />
    );
    const others = operadoras.filter((x) => x.slug !== o.slug);
    return (
        <div className="min-h-screen bg-white">
            <section className={`pt-5 pb-12 md:pt-12 md:pb-16 px-4 ${t.heroBg}`}>
                <div className="container mx-auto max-w-4xl">
                    <nav aria-label="Trilha" className="mb-4 text-sm text-stone-600">
                        <Link href="/" className="inline-block py-1.5 hover:underline">Início</Link> <span aria-hidden>›</span>{" "}
                        <Link href={REEMBOLSO_PATH} className="inline-block py-1.5 hover:underline">Reembolso</Link> <span aria-hidden>›</span> <span>{o.name}</span>
                    </nav>
                    <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${t.heroEyebrow}`}>Guia de reembolso · {o.name}</p>
                    <h1 className={`font-serif text-[1.75rem] md:text-5xl font-semibold leading-[1.15] md:leading-tight mb-4 ${t.heroHeading}`}>
                        <Editable k={k("h1")}>{`Como pedir reembolso de psicólogo ${o.prep}`}</Editable>
                    </h1>
                    <Editable as="p" k={k("lead")} multiline className={`text-base md:text-xl leading-snug md:leading-relaxed max-w-2xl mb-6 ${t.heroText}`}>{o.lead}</Editable>
                    <ul className="mb-6 flex flex-wrap gap-2 text-sm text-stone-700">
                        {["Atendimento particular, sem convênio", "Recibo com CRP 06/157908", `Canal: ${o.channel}`].map((f) => (
                            <li key={f} className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 border border-stone-200">
                                <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} aria-hidden />{f}
                            </li>
                        ))}
                    </ul>
                    {cta("hero")}
                    <p className="mt-4 text-sm text-stone-600 max-w-xl">Este site não tem vínculo com a {o.name}. As regras variam por contrato: confirme sempre com a operadora. Informações das páginas oficiais consultadas em {REEMBOLSO_CHECKED}.</p>
                </div>
            </section>

            <article className="px-4">
                <div className="container mx-auto max-w-3xl">
                    <section className="py-12 md:py-16">
                        <Illustration image={REEMBOLSO_IMAGE} k="reembolso.image" className="mb-10" />
                        <H2>Passo a passo</H2>
                        <ol className="relative space-y-6 border-l-2 border-stone-200 pl-6">
                            {o.steps.map((s, i) => (
                                <li key={s.title} className="relative">
                                    <span className={`absolute -left-[2.35rem] top-0 w-7 h-7 rounded-full text-white text-sm font-semibold flex items-center justify-center ${t.stepBg}`}>{i + 1}</span>
                                    <h3 className="font-semibold text-slate-900 text-lg mb-1">{s.title}</h3>
                                    <p className="text-slate-700 leading-relaxed">{s.text}</p>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {o.documents && (
                        <section className="py-12 md:py-16 border-t border-slate-200">
                            <H2>Documentos que a {o.name} lista para terapias</H2>
                            <Dots items={o.documents} />
                        </section>
                    )}

                    {o.deadlines && (
                        <section className="py-12 md:py-16 border-t border-slate-200">
                            <H2>Prazos</H2>
                            <Dots items={o.deadlines} />
                        </section>
                    )}

                    {o.notes && (
                        <div role="note" className="my-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 space-y-2">
                            {o.notes.map((n) => <p key={n}>{n}</p>)}
                            <p>Canal oficial: <a href={o.officialUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline [overflow-wrap:anywhere]">{o.officialUrl.replace(/^https?:\/\//, "")}</a></p>
                        </div>
                    )}

                    <section className="py-12 md:py-16 border-t border-slate-200">
                        <H2>O que conferir no seu contrato</H2>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {CONTRACT_CHECKS.map((c) => (
                                <div key={c.title} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
                                    <h3 className="font-semibold text-slate-900 mb-1">{c.title}</h3>
                                    <p className="text-sm text-slate-700 leading-relaxed">{c.text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="py-12 md:py-16 border-t border-slate-200">
                        <H2>O que você recebe de João</H2>
                        <Dots items={FROM_JOAO} />
                        <p className="mt-6 text-slate-700">
                            Veja como funcionam a <Link href="/psicoterapia" className="font-semibold text-green-800 underline">psicoterapia</Link> e a{" "}
                            <Link href="/avaliacao-neuropsicologica" className="font-semibold text-green-800 underline">avaliação neuropsicológica</Link> (somente presencial, com pedido médico).
                        </p>
                    </section>

                    <section className="py-12 md:py-16 border-t border-slate-200">
                        <H2>{LAW_BLOCK.title}</H2>
                        {LAW_BLOCK.paragraphs.map((p) => <p key={p} className="mb-4 text-slate-700 leading-relaxed">{p}</p>)}
                        <p className="text-slate-700">Leia também: <Link href="/perguntas/a-ans-obriga-cobertura-de-avaliacao-neuropsicologica" className="font-semibold text-green-800 underline">a ANS obriga a cobertura de avaliação neuropsicológica?</Link></p>
                    </section>

                    <section className="py-12 md:py-16 border-t border-slate-200" id="faq">
                        <H2>Perguntas frequentes</H2>
                        <FaqAccordion items={REEMBOLSO_FAQ.map((f, i) => ({ id: i, question: f.question, answer: f.answer }))} />
                    </section>
                </div>
            </article>

            <section className="pb-12 px-4" id="referencias">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Fontes (consultadas em {REEMBOLSO_CHECKED})</h2>
                    <ol className="space-y-2 text-sm text-slate-600 leading-relaxed">
                        {[...o.sources, ...LAW_BLOCK.sources].map((s, i) => (
                            <li key={s.url}>[{i + 1}] {s.text} <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline [overflow-wrap:anywhere]">{s.url.replace(/^https?:\/\//, "")}</a></li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className={`py-12 md:py-14 px-4 ${t.soft}`}>
                <div className="container mx-auto max-w-2xl text-center">
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-3">Ficou alguma dúvida sobre o recibo?</h2>
                    <p className="mb-6 text-slate-700">João Vitor Fernandes, psicólogo, CRP 06/157908. Valores informados pelo WhatsApp.</p>
                    {cta("closing")}
                    <CredentialBand className="mt-8 text-left" />
                </div>
            </section>

            <nav className="py-12 px-4" aria-label="Outras operadoras">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="font-serif text-xl font-semibold text-slate-900 mb-4">Guias de outras operadoras</h2>
                    <ul className="flex flex-wrap gap-3">
                        {others.map((x) => (
                            <li key={x.slug}><Link href={operadoraPath(x.slug)} className="inline-block rounded-full border border-stone-300 px-4 py-2 font-semibold text-stone-800 hover:bg-stone-50">{x.name}</Link></li>
                        ))}
                        <li><Link href="/perguntas/como-pedir-reembolso-de-psicoterapia-no-plano-de-saude" className="inline-block rounded-full border border-stone-300 px-4 py-2 font-semibold text-stone-800 hover:bg-stone-50">Outros planos</Link></li>
                    </ul>
                </div>
            </nav>

            <Contact />
            <Footer />
        </div>
    );
}
