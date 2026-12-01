import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsappCtaButton } from "@/components/WhatsappCta";
import { Editable } from "@/edit/Editable";
import { Illustration } from "@/components/Illustration";
import { CONTRACT_CHECKS, GENERIC_STEPS, REEMBOLSO_IMAGE, REEMBOLSO_PATH, REEMBOLSO_SOURCE, REEMBOLSO_WHATSAPP_MESSAGE, operadoraPath, operadoras } from "@/content/reembolso";
import { breadcrumbNode, graph, webPageNode } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { LANDING_THEMES } from "@/lib/service-themes";

const t = LANDING_THEMES.stone;
const DESCRIPTION = "Guias para pedir reembolso de psicoterapia e de avaliação neuropsicológica no plano de saúde: Bradesco Saúde, SulAmérica, Amil e Porto Saúde. Atendimento particular com recibo.";

export const metadata: Metadata = buildMetadata({ absoluteTitle: "Reembolso de psicólogo no plano de saúde: guias por operadora", description: DESCRIPTION, path: REEMBOLSO_PATH, image: { url: REEMBOLSO_IMAGE.src, width: REEMBOLSO_IMAGE.width, height: REEMBOLSO_IMAGE.height, alt: REEMBOLSO_IMAGE.alt } });

export default function Page() {
    return (
        <div className="min-h-screen bg-white">
            <JsonLd data={graph(webPageNode({ path: REEMBOLSO_PATH, name: "Reembolso de psicólogo no plano de saúde", description: DESCRIPTION }), breadcrumbNode([{ name: "Reembolso", path: REEMBOLSO_PATH }]))} />
            <section className={`pt-8 pb-12 md:pt-16 md:pb-16 px-4 ${t.heroBg}`}>
                <div className="container mx-auto max-w-4xl">
                    <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${t.heroEyebrow}`}>Guias de reembolso</p>
                    <Editable as="h1" k="reembolso.hub.h1" className={`font-serif text-[1.75rem] md:text-5xl font-semibold leading-tight mb-4 ${t.heroHeading}`}>Reembolso de psicólogo no plano de saúde</Editable>
                    <Editable as="p" k="reembolso.hub.lead" multiline className={`text-base md:text-xl leading-relaxed max-w-2xl mb-6 ${t.heroText}`}>
                        O atendimento com João Vitor Fernandes (CRP 06/157908) é particular, sem convênio, e cada sessão tem recibo para você pedir reembolso ao seu plano. Escolha a sua operadora para ver o passo a passo.
                    </Editable>
                    <WhatsappCtaButton message={REEMBOLSO_WHATSAPP_MESSAGE} source={REEMBOLSO_SOURCE} textKey="reembolso.cta" text="Tirar dúvidas pelo WhatsApp" btnClass={t.cta} size="responsive" marker="hero" />
                </div>
            </section>
            <div className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
                <Illustration image={REEMBOLSO_IMAGE} k="reembolso.image" className="mb-12" />
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-5">Escolha a operadora</h2>
                <ul className="grid gap-4 sm:grid-cols-2 mb-14">
                    {operadoras.map((o) => (
                        <li key={o.slug} className="relative rounded-2xl border border-stone-200 bg-stone-50 p-5 hover:border-stone-400">
                            <Link href={operadoraPath(o.slug)} className="font-semibold text-lg text-slate-900 after:absolute after:inset-0">Reembolso {o.prep}</Link>
                            <p className="mt-1 text-sm text-slate-600">{o.channel}</p>
                        </li>
                    ))}
                </ul>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-5">Passo a passo para qualquer plano</h2>
                <ol className="space-y-4 mb-14 list-decimal pl-6 text-slate-700">
                    {GENERIC_STEPS.map((s) => <li key={s.title}><strong className="text-slate-900">{s.title}.</strong> {s.text}</li>)}
                </ol>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-5">O que conferir no contrato</h2>
                <ul className="space-y-2 mb-10 text-slate-700">{CONTRACT_CHECKS.map((c) => <li key={c.title}><strong className="text-slate-900">{c.title}:</strong> {c.text}</li>)}</ul>
                <p className="text-slate-700">
                    Leia também: <Link href="/perguntas/como-pedir-reembolso-de-psicoterapia-no-plano-de-saude" className="font-semibold text-green-800 underline">como pedir reembolso de psicoterapia no plano de saúde</Link> e{" "}
                    <Link href="/perguntas/o-plano-de-saude-cobre-avaliacao-neuropsicologica" className="font-semibold text-green-800 underline">o plano de saúde cobre avaliação neuropsicológica?</Link>
                </p>
                <p className="mt-8 text-sm text-slate-500">Este site não tem vínculo com nenhuma operadora. As regras variam por contrato: confirme sempre com a sua.</p>
            </div>
            <Footer />
        </div>
    );
}
