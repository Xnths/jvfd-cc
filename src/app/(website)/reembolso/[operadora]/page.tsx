import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReembolsoGuide } from "@/components/reembolso/ReembolsoGuide";
import { REEMBOLSO_FAQ, REEMBOLSO_IMAGE, REEMBOLSO_PATH, getOperadora, operadoraPath, operadoras } from "@/content/reembolso";
import { breadcrumbNode, faqNode, graph, webPageNode } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

// Static guides (src/content/reembolso.ts). No `dynamicParams = false` (Next 16 regenerates revalidated pages of such
// routes as 404s); unknown slugs get notFound().
export const revalidate = 86400;

type Params = { operadora: string };

export function generateStaticParams(): Params[] {
    return operadoras.map((o) => ({ operadora: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const o = getOperadora((await params).operadora);
    if (!o) return {};
    return buildMetadata({ absoluteTitle: `${o.metaTitle} | João Fernandes`, description: o.metaDescription, path: operadoraPath(o.slug), image: { url: REEMBOLSO_IMAGE.src, width: REEMBOLSO_IMAGE.width, height: REEMBOLSO_IMAGE.height, alt: REEMBOLSO_IMAGE.alt } });
}

export default async function Page({ params }: { params: Promise<Params> }) {
    const o = getOperadora((await params).operadora);
    if (!o) notFound();
    const path = operadoraPath(o.slug);
    return (
        <>
            <JsonLd
                data={graph(
                    webPageNode({ path, name: `Como pedir reembolso de psicólogo ${o.prep}`, description: o.metaDescription }),
                    breadcrumbNode([{ name: "Reembolso", path: REEMBOLSO_PATH }, { name: o.name, path }]),
                    faqNode(REEMBOLSO_FAQ, path),
                )}
            />
            <ReembolsoGuide o={o} />
        </>
    );
}
