import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { CredentialBand } from "@/components/CredentialBand";
import { Footer } from "@/components/Footer";
import { StickyWhatsappBar } from "@/components/StickyWhatsappBar";
import { WhatsappCtaButton } from "@/components/WhatsappCta";
import { avaliacaoCta } from "@/components/avaliacao/cta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { AVALIACAO_PATH, SUBPAGE } from "@/content/avaliacoes";
import { DUVIDAS_HUB, DUVIDAS_PATH, duvidaPath, duvidas } from "@/content/avaliacao-duvidas";
import { Editable } from "@/edit/Editable";
import { breadcrumbNode, graph, webPageNode } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({ absoluteTitle: DUVIDAS_HUB.metaTitle, description: DUVIDAS_HUB.metaDescription, path: DUVIDAS_PATH });

export default async function Page() {
    const cta = await avaliacaoCta();
    const btn = "bg-green-700 hover:bg-green-800 text-white focus-visible:ring-green-500";
    return (
        <div className="min-h-screen bg-white">
            <JsonLd
                data={graph(
                    webPageNode({ path: DUVIDAS_PATH, name: DUVIDAS_HUB.h1, description: DUVIDAS_HUB.metaDescription }),
                    breadcrumbNode([
                        { name: SUBPAGE.breadcrumbParent, path: AVALIACAO_PATH },
                        { name: "Dúvidas", path: DUVIDAS_PATH },
                    ]),
                )}
            />
            <section className="pt-5 pb-12 md:pt-12 md:pb-16 px-4 bg-gradient-to-b from-slate-50 to-white">
                <div className="container mx-auto max-w-4xl">
                    <Breadcrumb className="mb-3 md:mb-4">
                        <BreadcrumbList className="text-sm [&_a]:inline-block [&_a]:py-1.5">
                            <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">{SUBPAGE.breadcrumbHome}</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbLink asChild><Link href={AVALIACAO_PATH}>{SUBPAGE.breadcrumbParent}</Link></BreadcrumbLink></BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem><BreadcrumbPage>Dúvidas</BreadcrumbPage></BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                    <Editable as="h1" k="avaliacao.duvidas.hub.h1" className="font-serif text-[1.75rem] md:text-5xl font-semibold leading-tight text-slate-900 mb-4">{DUVIDAS_HUB.h1}</Editable>
                    <Editable as="p" k="avaliacao.duvidas.hub.lead" multiline className="text-base md:text-xl leading-relaxed text-slate-600 max-w-2xl mb-6">{DUVIDAS_HUB.lead}</Editable>
                    <CredentialBand className="mb-6 max-w-3xl" />
                    <WhatsappCtaButton message={cta.message} source={cta.source} textKey="avaliacao.duvidas.cta_hero" text="Tirar uma dúvida pelo WhatsApp" btnClass={btn} size="responsive" marker="hero" />
                </div>
            </section>
            <div className="container mx-auto max-w-4xl px-4 pb-16">
                <ul className="grid gap-6 md:grid-cols-3">
                    {duvidas.map((d) => (
                        <li key={d.slug} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-400 hover:shadow-md">
                            <Image src={d.image.src} alt="" width={d.image.width} height={d.image.height} sizes="(max-width: 768px) 100vw, 300px" className="aspect-[16/9] w-full object-cover" />
                            <div className="p-5">
                                <Link href={duvidaPath(d.slug)} className="font-serif text-lg font-semibold text-slate-900 after:absolute after:inset-0">{d.h1}</Link>
                                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d.card.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="mt-12 rounded-2xl bg-green-50 p-6 text-center md:p-8">
                    <Editable as="h2" k="avaliacao.duvidas.closing_title" className="font-serif text-2xl font-semibold text-slate-900 mb-5">{SUBPAGE.closingTitle}</Editable>
                    <WhatsappCtaButton message={cta.message} source={cta.source} textKey="avaliacao.sub.cta_closing" text={SUBPAGE.cta} btnClass={btn} size="responsive" marker="closing" />
                    <p className="mt-4 text-sm text-slate-600">{SUBPAGE.closingNote}</p>
                </div>
                <p className="mt-10 text-base">
                    <Link href={AVALIACAO_PATH} className="inline-block py-2 font-semibold text-green-700 underline">Como funciona a avaliação neuropsicológica</Link>
                </p>
            </div>
            <Contact />
            <Footer />
            <StickyWhatsappBar message={cta.message} source={cta.source} btnClass={btn} text={SUBPAGE.cta} textKey="avaliacao.sub.sticky_cta" note={SUBPAGE.stickyNote} noteKey="avaliacao.sub.sticky_note" />
        </div>
    );
}
