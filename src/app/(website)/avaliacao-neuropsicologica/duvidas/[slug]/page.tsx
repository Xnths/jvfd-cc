import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { CredentialBand } from "@/components/CredentialBand";
import { Footer } from "@/components/Footer";
import { Illustration } from "@/components/Illustration";
import { StickyWhatsappBar } from "@/components/StickyWhatsappBar";
import { WhatsappCtaButton } from "@/components/WhatsappCta";
import { BringList, FactChips, FaqAccordion, NoReferralBand } from "@/components/AvaliacaoBlocks";
import { DuvidasLinks } from "@/components/avaliacao/DuvidasLinks";
import { avaliacaoCta } from "@/components/avaliacao/cta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { AVALIACAO_PATH, SUBPAGE } from "@/content/avaliacoes";
import { DUVIDAS_PATH, duvidaPath, duvidas, getDuvida } from "@/content/avaliacao-duvidas";
import { Editable } from "@/edit/Editable";
import { breadcrumbNode, credentialPersonNode, faqNode, graph, webPageNode } from "@/lib/jsonld";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { LANDING_THEMES } from "@/lib/service-themes";

// Static question pages (src/content/avaliacao-duvidas.ts). No `dynamicParams = false` (Next 16 regenerates revalidated
// pages of such routes as 404s); unknown slugs get notFound().
export const revalidate = 86400;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
    return duvidas.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const d = getDuvida((await params).slug);
    if (!d) return {};
    return buildMetadata({
        absoluteTitle: d.metaTitle,
        description: d.metaDescription,
        path: duvidaPath(d.slug),
        image: { url: d.image.src, width: d.image.width, height: d.image.height, alt: d.image.alt },
    });
}

export default async function Page({ params }: { params: Promise<Params> }) {
    const d = getDuvida((await params).slug);
    if (!d) notFound();

    const t = LANDING_THEMES[d.theme];
    const path = duvidaPath(d.slug);
    const k = (f: string) => `avaliacao.duvidas.${d.slug}.${f}`;
    const cta = await avaliacaoCta();
    const button = (key: string, marker?: string, text: string = SUBPAGE.cta) => (
        <WhatsappCtaButton message={cta.message} source={cta.source} textKey={key} text={text} btnClass={t.cta} size="responsive" marker={marker} />
    );
    const H2 = ({ id, children }: { id: string; children: string }) => (
        <Editable as="h2" k={k(`${id}_title`)} className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-5">{children}</Editable>
    );

    return (
        <div className="min-h-screen bg-white">
            <JsonLd
                data={graph(
                    {
                        ...webPageNode({ path, name: d.h1, description: d.metaDescription, type: "MedicalWebPage" }),
                        primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(d.image.src), width: d.image.width, height: d.image.height, caption: d.image.alt },
                        author: { "@id": credentialPersonNode()["@id"] },
                    },
                    credentialPersonNode(),
                    breadcrumbNode([
                        { name: SUBPAGE.breadcrumbParent, path: AVALIACAO_PATH },
                        { name: "Dúvidas", path: DUVIDAS_PATH },
                        { name: d.card.title, path },
                    ]),
                    faqNode([{ question: d.h1, answer: d.answer }, ...d.faq], path),
                )}
            />

            <section className={`pt-5 pb-12 md:pt-12 md:pb-16 px-4 ${t.heroBg}`}>
                <div className="container mx-auto max-w-4xl">
                    <Breadcrumb className="mb-3 md:mb-4">
                        <BreadcrumbList className="text-sm [&_a]:inline-block [&_a]:py-1.5">
                            <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">{SUBPAGE.breadcrumbHome}</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link href={AVALIACAO_PATH}>{SUBPAGE.breadcrumbParent}</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link href={DUVIDAS_PATH}>Dúvidas</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden sm:block" />
                            <BreadcrumbItem className="hidden sm:inline-flex"><BreadcrumbPage>{d.card.title}</BreadcrumbPage></BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                    <Editable as="h1" k={k("h1")} className={`font-serif text-[1.75rem] md:text-5xl font-semibold leading-[1.15] md:leading-tight mb-3 md:mb-5 ${t.heroHeading}`}>{d.h1}</Editable>
                    <Editable as="p" k={k("answer")} multiline className={`text-base md:text-xl leading-snug md:leading-relaxed max-w-2xl mb-4 md:mb-8 ${t.heroText}`}>{d.answer}</Editable>
                    {button("avaliacao.sub.cta_hero", "hero")}
                    <CredentialBand className="mt-6 max-w-3xl" />
                    <FactChips className="mt-4 max-w-2xl" items={SUBPAGE.chips.map((chip, i) => <Editable key={i} k={`avaliacao.sub.chip_${i}`}>{chip}</Editable>)} />
                </div>
            </section>

            <article className="px-4">
                <div className="container mx-auto max-w-3xl text-lg text-slate-700 leading-relaxed">
                    <Illustration image={d.image} k={k("image")} className="pt-12 md:pt-16" />

                    {d.steps && (
                        <section className="py-12 md:py-16" id="passo-a-passo">
                            <H2 id="steps">{d.stepsTitle ?? "Passo a passo"}</H2>
                            <ol className={`relative space-y-6 border-l-2 pl-6 ${t.line}`}>
                                {d.steps.map((s, i) => (
                                    <li key={i} className="relative">
                                        <span className={`absolute -left-[2.35rem] top-0 flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold text-white ${t.stepBg}`}>{i + 1}</span>
                                        <Editable as="h3" k={k(`step_${i}_title`)} className="font-semibold text-slate-900">{s.title}</Editable>
                                        <Editable as="p" k={k(`step_${i}_text`)} multiline className="mt-1 text-base text-slate-600">{s.text}</Editable>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}

                    {d.sections.map((s, i) => (
                        <section key={i} className={`py-12 md:py-16 ${i > 0 || d.steps ? "border-t border-slate-200" : ""}`} id={`secao-${i + 1}`}>
                            <H2 id={`section_${i}`}>{s.title}</H2>
                            {s.paragraphs.map((p, j) => (
                                <Editable key={j} as="p" k={k(`section_${i}_p_${j}`)} multiline className="mb-4">{p}</Editable>
                            ))}
                            {s.bullets && (
                                <ul className="mt-2 space-y-3">
                                    {s.bullets.map((b, j) => (
                                        <li key={j} className="flex gap-3">
                                            <span className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 ${t.dot}`} aria-hidden />
                                            <Editable k={k(`section_${i}_bullet_${j}`)}>{b}</Editable>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                    {d.crisisLine && (
                        <Editable as="p" k={k("crisis_line")} className="mb-12 rounded-xl border border-amber-300 bg-amber-50 p-4 text-base text-slate-800">{d.crisisLine}</Editable>
                    )}

                    {d.noReferral && (
                        <NoReferralBand
                            className="mb-12"
                            title={<Editable k="avaliacao.sub.no_referral_title">{SUBPAGE.noReferral.title}</Editable>}
                            text={<Editable k="avaliacao.sub.no_referral_text" multiline>{SUBPAGE.noReferral.text}</Editable>}
                            cta={button("avaliacao.sub.no_referral_cta", undefined, SUBPAGE.noReferral.cta)}
                        />
                    )}

                    {d.bring && (
                        <BringList
                            className="mb-12"
                            title={<Editable k="avaliacao.sub.bring_title">{SUBPAGE.bring.title}</Editable>}
                            items={SUBPAGE.bring.items.map((item, i) => <Editable key={i} k={`avaliacao.sub.bring_${i}`}>{item}</Editable>)}
                        />
                    )}

                    <section className="py-12 md:py-16 border-t border-slate-200" id="faq">
                        <H2 id="faq">{SUBPAGE.faqTitle}</H2>
                        <FaqAccordion
                            items={d.faq.map((f, i) => ({
                                id: i,
                                question: <Editable k={k(`faq_${i}_q`)}>{f.question}</Editable>,
                                answer: <Editable k={k(`faq_${i}_a`)} multiline>{f.answer}</Editable>,
                            }))}
                        />
                    </section>

                    <section className="pb-12" aria-label="Leia também">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3">Leia também</h2>
                        <ul className="space-y-1 text-base">
                            {d.related.map((r) => (
                                <li key={r.href}>
                                    <Link href={r.href} className="inline-block py-1.5 font-semibold text-green-700 underline">{r.text}</Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </article>

            <section className="pb-12 px-4" id="referencias">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">{SUBPAGE.refsTitle}</h2>
                    <ol className="space-y-3 md:space-y-2 text-sm md:text-xs text-slate-600 md:text-slate-500 leading-relaxed">
                        {d.references.map((r, i) => (
                            <li key={i}>
                                [{i + 1}] {r.text}{" "}
                                {r.doi && (
                                    <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline [overflow-wrap:anywhere]">doi:{r.doi}</a>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className={`py-12 md:py-14 px-4 ${t.soft}`}>
                <div className="container mx-auto max-w-2xl text-center">
                    <Editable as="h2" k="avaliacao.sub.closing_title" className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-6">{SUBPAGE.closingTitle}</Editable>
                    {button("avaliacao.sub.cta_closing", "closing")}
                    <Editable as="p" k="avaliacao.sub.closing_note" multiline className="mt-4 text-sm text-slate-600 max-w-md mx-auto">{SUBPAGE.closingNote}</Editable>
                </div>
            </section>

            <DuvidasLinks exclude={d.slug} />

            <Contact />
            <Footer />
            <StickyWhatsappBar
                message={cta.message}
                source={cta.source}
                btnClass={t.cta}
                text={SUBPAGE.cta}
                textKey="avaliacao.sub.sticky_cta"
                note={SUBPAGE.stickyNote}
                noteKey="avaliacao.sub.sticky_note"
            />
        </div>
    );
}
