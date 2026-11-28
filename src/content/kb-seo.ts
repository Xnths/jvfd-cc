// Knowledge base (glossário / perguntas) SEO and service links. Plain module, safe for server routes.
//
// - `KB_META`: title/description overrides for pages whose snippet gave the whole answer away (Search Console,
//   2026-11: positions 6–17 with no clicks). Titles go through the layout template " | Psicólogo João Fernandes".
// - `kbService()`: which service a glossary term or question sends the reader to (KnowledgeCta + markdown twins).
//   Links to the avaliação use the exact anchor "avaliação neuropsicológica", so the service page is the main page
//   for that phrase.
import { AVALIACAO_PATH, AVALIACAO_WHATSAPP_MESSAGE } from "./avaliacao-cta";

export type KbMeta = { title: string; description: string };

export const KB_META: Record<string, KbMeta> = {
    "perguntas/como-consultar-o-crp-de-um-psicologo": {
        title: "Como consultar o CRP de um psicólogo: passo a passo",
        description: "Onde pesquisar o registro no cadastro nacional do CFP, o que conferir no resultado e como consultar psicólogos de SP (CRP-06) e do RJ (CRP-05).",
    },
    "glossario/devolutiva": {
        title: "Devolutiva: o que acontece e como se preparar",
        description: "O que você recebe na sessão devolutiva de uma avaliação, quem participa e que perguntas levar. Com base na Resolução CFP 06/2019.",
    },
    "perguntas/quem-pode-fazer-avaliacao-neuropsicologica": {
        title: "Quem pode fazer avaliação neuropsicológica? Regras do CFP",
        description: "Por que os testes só podem ser aplicados por psicólogo com CRP ativo, como conferir a formação de quem vai avaliar e o papel do pedido médico.",
    },
    "glossario/reforcamento": {
        title: "Reforçamento: o que é, tipos e exemplos do dia a dia",
        description: "Reforço positivo e negativo com exemplos do cotidiano, a diferença para punição e como a Análise do Comportamento usa o conceito na terapia.",
    },
    "perguntas/o-plano-de-saude-cobre-avaliacao-neuropsicologica": {
        title: "Plano de saúde cobre avaliação neuropsicológica?",
        description: "O que a lei diz, o que conferir no contrato e como pedir reembolso com recibo e pedido médico. Guias para Bradesco Saúde, SulAmérica, Amil e Porto.",
    },
    "glossario/esquiva-experiencial": {
        title: "Esquiva experiencial: o que é e exemplos",
        description: "Por que evitar o que se sente pode manter o sofrimento, exemplos comuns e como a terapia de aceitação e compromisso (ACT) trabalha a esquiva.",
    },
    "glossario/avaliacao-neuropsicologica": {
        title: "Avaliação neuropsicológica: definição",
        description: "Definição e termos relacionados (laudo, devolutiva, SATEPSI), com o link para saber como a avaliação funciona na prática na Vila Madalena (SP).",
    },
};

/** Meta description fallback: whole words, ≤155 chars, with an ellipsis when cut. */
export function snippet(text: string, max = 155): string {
    const t = text.replace(/\s+/g, " ").trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    const sentence = cut.lastIndexOf(". ");
    if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–-]+$/, "") + "…";
}

export type KbServiceKey = "avaliacao" | "psicoterapia" | "lgbtqia" | "plantao";

export type KbService = {
    key: KbServiceKey;
    href: string;
    /** Exact anchor text for the service link. */
    anchor: string;
    title: string;
    text: string;
    facts: string[];
    button: string;
    message: string;
    /** analytics source; existing service keys stay untouched, this is new. */
    source: string;
    /** Condition subpages shown next to the main link. */
    more?: { href: string; label: string }[];
};

const PSICOTERAPIA_MESSAGE = "Olá! Gostaria de agendar uma primeira conversa. Vi o site e gostaria de saber mais.";

const SERVICES: Record<KbServiceKey, Omit<KbService, "more">> = {
    avaliacao: {
        key: "avaliacao",
        href: AVALIACAO_PATH,
        anchor: "avaliação neuropsicológica",
        title: "Precisa de uma avaliação neuropsicológica?",
        text: "João Vitor Fernandes (CRP 06/157908), pós-graduado em Neuropsicologia pelo Hospital Israelita Albert Einstein, faz a avaliação para crianças, adolescentes e adultos, com pedido médico.",
        facts: ["Presencial na Vila Madalena (SP)", "Com pedido médico", "Recibo para reembolso"],
        button: "Falar sobre a avaliação no WhatsApp",
        message: AVALIACAO_WHATSAPP_MESSAGE,
        source: "knowledge_cta",
    },
    psicoterapia: {
        key: "psicoterapia",
        href: "/psicoterapia",
        anchor: "psicoterapia em Análise do Comportamento",
        title: "Quer conversar sobre isso em terapia?",
        text: "João Vitor Fernandes (CRP 06/157908) atende adultos em psicoterapia baseada na Análise do Comportamento, online ou presencial.",
        facts: ["Online ou na Vila Madalena (SP)", "Sessões de cerca de 50 minutos", "Recibo para reembolso"],
        button: "Agendar uma primeira conversa",
        message: PSICOTERAPIA_MESSAGE,
        source: "knowledge_cta",
    },
    lgbtqia: {
        key: "lgbtqia",
        href: "/lgbtqia",
        anchor: "psicólogo LGBTQIA+",
        title: "Procurando um psicólogo LGBTQIA+?",
        text: "João Vitor Fernandes (CRP 06/157908) é psicólogo gay e atende pessoas LGBTQIA+ de forma afirmativa, online ou presencial.",
        facts: ["Online ou na Vila Madalena (SP)", "Atendimento afirmativo", "Recibo para reembolso"],
        button: "Agendar uma primeira conversa",
        message: PSICOTERAPIA_MESSAGE,
        source: "knowledge_cta",
    },
    plantao: {
        key: "plantao",
        href: "/plantao",
        anchor: "plantão psicológico",
        title: "Passando por um momento difícil?",
        text: "Em risco imediato, ligue SAMU 192 ou CVV 188. Para acolhimento com João Vitor Fernandes (CRP 06/157908), veja como funciona o plantão psicológico.",
        facts: ["SAMU 192", "CVV 188"],
        button: "Falar pelo WhatsApp",
        message: PSICOTERAPIA_MESSAGE,
        source: "knowledge_cta",
    },
};

const C = (slug: string) => `${AVALIACAO_PATH}/${slug}`;

/** Explicit term/question → service map; questions fall back to their topic. */
const BY_SLUG: Record<string, { key: KbServiceKey; more?: { href: string; label: string }[] }> = {
    "glossario/avaliacao-neuropsicologica": { key: "avaliacao" },
    "glossario/neuropsicologia": { key: "avaliacao" },
    "glossario/funcoes-executivas": { key: "avaliacao" },
    "glossario/atencao": { key: "avaliacao", more: [{ href: C("tdah-adulto"), label: "TDAH em adultos" }] },
    "glossario/memoria-de-trabalho": { key: "avaliacao" },
    "glossario/laudo-psicologico": { key: "avaliacao" },
    "glossario/devolutiva": { key: "avaliacao" },
    "glossario/satepsi": { key: "avaliacao" },
    "glossario/tdah": { key: "avaliacao", more: [{ href: C("tdah"), label: "TDAH" }, { href: C("tdah-adulto"), label: "TDAH em adultos" }] },
    "glossario/tea": { key: "avaliacao", more: [{ href: C("autismo-tea"), label: "Autismo (TEA)" }, { href: C("autismo-adulto"), label: "Autismo em adultos" }] },
    "glossario/comprometimento-cognitivo-leve": { key: "avaliacao", more: [{ href: C("memoria-e-demencias"), label: "Memória e demências" }] },
    "glossario/dislexia": { key: "avaliacao", more: [{ href: C("transtornos-de-aprendizagem"), label: "Transtornos de aprendizagem" }, { href: C("infantil"), label: "Crianças e adolescentes" }] },
    "glossario/plantao-psicologico": { key: "plantao" },
    "glossario/psicoterapia-afirmativa-lgbtqia": { key: "lgbtqia" },
    "perguntas/o-que-e-psicoterapia-afirmativa-lgbtqia": { key: "lgbtqia" },
    "perguntas/o-que-fazer-em-uma-crise-emocional": { key: "plantao" },
    "perguntas/criancas-podem-fazer-avaliacao-neuropsicologica": { key: "avaliacao", more: [{ href: C("infantil"), label: "Avaliação de crianças e adolescentes" }] },
    "perguntas/a-avaliacao-neuropsicologica-diagnostica-tdah": { key: "avaliacao", more: [{ href: C("tdah"), label: "TDAH" }, { href: C("tdah-adulto"), label: "TDAH em adultos" }] },
    "perguntas/autismo-e-tea-sao-a-mesma-coisa": { key: "avaliacao", more: [{ href: C("autismo-tea"), label: "Autismo (TEA)" }, { href: C("autismo-adulto"), label: "Autismo em adultos" }] },
    "perguntas/esquecimento-e-normal-ou-demencia": { key: "avaliacao", more: [{ href: C("memoria-e-demencias"), label: "Memória, CCL e demências" }] },
    "perguntas/o-plano-de-saude-cobre-avaliacao-neuropsicologica": { key: "avaliacao", more: [{ href: "/reembolso", label: "Guias de reembolso por operadora" }] },
    "perguntas/a-ans-obriga-cobertura-de-avaliacao-neuropsicologica": { key: "avaliacao", more: [{ href: "/reembolso", label: "Guias de reembolso por operadora" }] },
    "perguntas/como-pedir-reembolso-de-psicoterapia-no-plano-de-saude": { key: "psicoterapia" },
};

/** Service for a KB page: `kind` is "glossario" or "perguntas"; questions fall back to their topic. */
export function kbService(kind: "glossario" | "perguntas", slug: string, topic?: string): KbService {
    const hit = BY_SLUG[`${kind}/${slug}`];
    const key: KbServiceKey = hit?.key ?? (topic === "avaliacao" ? "avaliacao" : "psicoterapia");
    return { ...SERVICES[key], more: hit?.more };
}

