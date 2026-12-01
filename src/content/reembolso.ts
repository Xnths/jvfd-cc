// Reimbursement guides per insurer (/reembolso, /reembolso/<operadora>). Plain module for pages, markdown and llms.txt.
//
// Rules: facts about an insurer only as read on its own public pages (URL + access date in `sources`); when the page
// could not be read, the guide stays generic and points to the official channel. No logos, no brand colors, no
// amounts or prices (CFP), no promise of coverage. Every page says the site has no link with the insurer.
// Legal facts: Lei 14.454/2022 (read at planalto.gov.br on 2026-11-28). Nothing here claims a session limit rule or
// that the Rol lists avaliação neuropsicológica: neither could be confirmed in a primary source.

export const REEMBOLSO_PATH = "/reembolso";
export const REEMBOLSO_CHECKED = "28/11/2026";
export const REEMBOLSO_WHATSAPP_MESSAGE = "Olá! Vi a página sobre reembolso e gostaria de saber mais sobre o atendimento.";
export const REEMBOLSO_SOURCE = "reembolso_page";

export type Source = { text: string; url: string };

export type Operadora = {
    slug: string;
    name: string;
    /** "na Bradesco Saúde", "no Amil"… used in H1 and titles. */
    prep: string;
    metaTitle: string;
    metaDescription: string;
    lead: string;
    /** True when the insurer's own public pages were read and the steps below come from them. */
    verified: boolean;
    channel: string;
    steps: { title: string; text: string }[];
    documents?: string[];
    deadlines?: string[];
    notes?: string[];
    officialUrl: string;
    sources: Source[];
};

export const GENERIC_STEPS = [
    { title: "Confira o contrato", text: "Veja se o seu plano tem reembolso (livre escolha) para sessões com psicólogo e para avaliação, qual o limite por atendimento e quais documentos a operadora pede." },
    { title: "Peça o pedido médico", text: "Muitas operadoras pedem um pedido médico com o diagnóstico ou a suspeita e o número de sessões. Para a avaliação neuropsicológica, o pedido médico é necessário de qualquer forma." },
    { title: "Faça o atendimento e pague", text: "O atendimento com João é particular. Depois do pagamento, você recebe o recibo com os dados do profissional e o número do CRP." },
    { title: "Envie a solicitação", text: "Junte recibo, pedido médico, comprovante de pagamento e o que mais o seu contrato pedir, e envie pelo canal oficial da operadora (em geral, o aplicativo)." },
    { title: "Acompanhe o pagamento", text: "O valor e o prazo do reembolso dependem do contrato. Guarde cópias de tudo o que enviou." },
];

export const CONTRACT_CHECKS = [
    { title: "Livre escolha", text: "Se o plano permite usar profissionais fora da rede e reembolsar parte do valor." },
    { title: "Limite por atendimento", text: "Quanto a operadora reembolsa por sessão ou por procedimento, segundo a tabela do seu contrato." },
    { title: "Documentos", text: "Recibo ou nota fiscal, pedido médico, relatório do profissional, comprovante de pagamento." },
    { title: "Prazos", text: "Até quando você pode pedir o reembolso depois do atendimento e em quanto tempo a operadora paga." },
];

export const LAW_BLOCK = {
    title: "O que diz a lei",
    paragraphs: [
        "O Rol de Procedimentos da ANS é a referência básica de cobertura dos planos de saúde contratados a partir de 1999. Desde a Lei 14.454/2022, um tratamento prescrito que não está no Rol deve ser coberto quando houver comprovação de eficácia baseada em evidências científicas e plano terapêutico, ou recomendação da Conitec ou de órgão de avaliação de tecnologias em saúde de renome internacional.",
        "Isso não significa que todo pedido será aprovado: a cobertura e o reembolso dependem do contrato e da análise da operadora. Em caso de negativa, peça a justificativa por escrito e, se precisar, procure a ANS.",
    ],
    sources: [
        { text: "Brasil. Lei nº 14.454, de 21 de setembro de 2022. Altera a Lei nº 9.656/1998 (art. 10, §§ 12 e 13).", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/L14454.htm" },
        { text: "Agência Nacional de Saúde Suplementar. Atualização do Rol de Procedimentos.", url: "https://www.gov.br/ans/pt-br/acesso-a-informacao/participacao-da-sociedade/atualizacao-do-rol-de-procedimentos" },
    ] as Source[],
};

export const FROM_JOAO = [
    "Recibo de cada sessão, com nome e número do CRP do profissional (CRP 06/157908).",
    "Na avaliação neuropsicológica, laudo e devolutiva ao final do processo.",
    "Se a sua operadora pedir relatório do profissional ou outro documento, combine com João pelo WhatsApp antes do primeiro atendimento.",
];

export const REEMBOLSO_FAQ = [
    { question: "João atende pelo convênio?", answer: "Não. O atendimento é particular, sem convênio médico. João emite recibo para você pedir reembolso ao seu plano; a cobertura depende do contrato." },
    { question: "Quanto o plano vai reembolsar?", answer: "Depende do seu contrato. Algumas operadoras oferecem uma prévia do valor no aplicativo antes do atendimento. Os valores do atendimento são informados pelo WhatsApp." },
    { question: "A avaliação neuropsicológica tem reembolso?", answer: "Depende do contrato e da análise da operadora. Antes de começar, pergunte à operadora quais documentos ela pede para esse tipo de atendimento. A avaliação é feita com pedido médico, somente presencial, na Vila Madalena (SP)." },
    { question: "Posso pedir reembolso de terapia online?", answer: "Muitos contratos aceitam, mas confirme com a operadora. O recibo é o mesmo para sessões online e presenciais." },
];

export const operadoras: Operadora[] = [
    {
        slug: "bradesco-saude",
        name: "Bradesco Saúde",
        prep: "na Bradesco Saúde",
        metaTitle: "Reembolso de psicólogo na Bradesco Saúde: passo a passo",
        metaDescription: "Como pedir reembolso de psicoterapia e de avaliação neuropsicológica na Bradesco Saúde: aplicativo, documentos para terapias, prazos e prévia de reembolso.",
        lead: "Passo a passo para pedir o reembolso de sessões com psicólogo e de avaliação neuropsicológica pelo aplicativo da Bradesco Saúde, com os documentos que a operadora lista nas páginas oficiais.",
        verified: true,
        channel: "Aplicativos Bradesco Saúde ou Bradesco Seguros",
        steps: [
            { title: "Confira o tipo de reembolso do seu plano", text: "A Bradesco Saúde separa os documentos por modalidade (Reembolso Específico e Reembolso Completo). Veja qual é a sua na área exclusiva do segurado." },
            { title: "Faça uma prévia, se quiser", text: "No aplicativo, em Serviços > Reembolso, a opção \"Calcular prévia de reembolso\" estima o valor antes do atendimento. Para psicoterapias, a operadora informa que o resultado aparece na hora. A prévia é uma estimativa, não uma autorização." },
            { title: "Junte os documentos", text: "Sessões de psicologia entram como terapias, não como consultas. Veja a lista abaixo." },
            { title: "Envie pelo aplicativo", text: "No aplicativo Bradesco Saúde, vá em \"Serviços de Reembolso\" e depois \"Solicitar Reembolso\". No aplicativo Bradesco Seguros, toque em \"Reembolso\" e depois \"Solicitar reembolso\"." },
            { title: "Acompanhe o prazo", text: "A operadora informa até 30 dias corridos para pagar, contados do recebimento de toda a documentação." },
        ],
        documents: [
            "Nota fiscal ou recibo (Receita Saúde) com CPF do profissional, registro ativo no conselho profissional, endereço e telefone.",
            "Pedido médico datado, assinado e carimbado, com o diagnóstico e o número de sessões previsto. Em terapia contínua, a operadora pede a renovação a cada 4 meses.",
            "Relatório do profissional com CPF, número do conselho, tipo de sessão (por exemplo, \"sessão de psicoterapia\"), assinatura e carimbo, enviado a cada pedido.",
            "Comprovante de pagamento (PIX, transferência, cartão etc.).",
        ],
        deadlines: [
            "Pedido: até um ano a partir da data do atendimento.",
            "Pagamento: até 30 dias corridos depois de receber toda a documentação; se a operadora pedir documentos complementares, o prazo recomeça a partir deles.",
        ],
        notes: [
            "As páginas da operadora também mencionam o cadastro do prestador no CNES. Confirme com a operadora e com João antes de começar.",
            "As páginas consultadas não tratam especificamente da avaliação neuropsicológica. Antes de começar a avaliação, pergunte à operadora quais documentos ela pede.",
        ],
        officialUrl: "https://www.bradescoseguros.com.br/clientes/produtos/plano-saude/reembolso",
        sources: [
            { text: "Bradesco Seguros. Plano de saúde: reembolso.", url: "https://www.bradescoseguros.com.br/clientes/produtos/plano-saude/reembolso" },
            { text: "Bradesco Seguros. Como solicitar reembolso.", url: "https://www.bradescoseguros.com.br/clientes/produtos/plano-saude/reembolso/como-solicitar" },
            { text: "Bradesco Seguros. Documentação necessária: Reembolso Completo.", url: "https://www.bradescoseguros.com.br/clientes/produtos/plano-saude/reembolso/documentacao-necessaria/reembolso-completo" },
            { text: "Bradesco Seguros. Valores e prazos.", url: "https://www.bradescoseguros.com.br/clientes/produtos/plano-saude/reembolso/valores-e-prazos" },
            { text: "Bradesco Seguros. Calcular valor do reembolso (prévia).", url: "https://www.bradescoseguros.com.br/clientes/produtos/plano-saude/reembolso/calcular-valor-do-reembolso" },
        ],
    },
    {
        slug: "sulamerica",
        name: "SulAmérica",
        prep: "na SulAmérica",
        metaTitle: "Reembolso de psicólogo na SulAmérica: como pedir",
        metaDescription: "Como pedir reembolso de psicoterapia e de avaliação neuropsicológica na SulAmérica: o que conferir no contrato, documentos que costumam ser pedidos e o canal no app.",
        lead: "O que preparar para pedir reembolso de sessões com psicólogo e de avaliação neuropsicológica na SulAmérica, e o que confirmar com a operadora.",
        verified: true,
        channel: "Aplicativo SulAmérica Saúde",
        steps: [
            { title: "Confira o contrato", text: "A SulAmérica orienta consultar as condições e os valores de reembolso de cada plano. Veja se o seu cobre sessões com psicólogo e avaliação." },
            ...GENERIC_STEPS.slice(1, 3),
            { title: "Envie pelo aplicativo", text: "A operadora informa que o reembolso é feito de forma digital pelo aplicativo SulAmérica Saúde, onde você envia os documentos." },
            GENERIC_STEPS[4],
        ],
        notes: ["A lista de documentos não aparece nas páginas públicas que consultamos. Confirme no aplicativo ou no manual do seu plano."],
        officialUrl: "https://portal.sulamericaseguros.com.br/saude/",
        sources: [{ text: "SulAmérica. Saúde: perguntas frequentes sobre reembolso.", url: "https://portal.sulamericaseguros.com.br/saude/" }],
    },
    {
        slug: "amil",
        name: "Amil",
        prep: "na Amil",
        metaTitle: "Reembolso de psicólogo na Amil: o que preparar",
        metaDescription: "Como se preparar para pedir reembolso de psicoterapia e de avaliação neuropsicológica na Amil: o que conferir no contrato, documentos e o que perguntar à operadora.",
        lead: "O que preparar para pedir reembolso de sessões com psicólogo e de avaliação neuropsicológica na Amil. As regras e os canais estão no contrato e nos canais oficiais da operadora.",
        verified: false,
        channel: "Canais oficiais da Amil (site e aplicativo)",
        steps: GENERIC_STEPS,
        notes: ["Não foi possível ler as páginas públicas de reembolso da Amil. Por isso este guia traz só o passo a passo geral; confirme documentos e prazos nos canais oficiais da operadora."],
        officialUrl: "https://www.amil.com.br/",
        sources: [],
    },
    {
        slug: "porto-saude",
        name: "Porto Saúde",
        prep: "na Porto Saúde",
        metaTitle: "Reembolso de psicólogo na Porto Saúde: o que preparar",
        metaDescription: "Como se preparar para pedir reembolso de psicoterapia e de avaliação neuropsicológica na Porto Saúde: contrato, documentos e o que perguntar à operadora.",
        lead: "O que preparar para pedir reembolso de sessões com psicólogo e de avaliação neuropsicológica na Porto Saúde. As regras e os canais estão no contrato e nos canais oficiais da operadora.",
        verified: false,
        channel: "Canais oficiais da Porto Saúde (site e aplicativo)",
        steps: GENERIC_STEPS,
        notes: ["Não foi possível ler as páginas públicas de reembolso da Porto Saúde. Por isso este guia traz só o passo a passo geral; confirme documentos e prazos nos canais oficiais da operadora."],
        officialUrl: "https://www.portoseguro.com.br/porto-seguro-saude",
        sources: [],
    },
];

export const getOperadora = (slug: string) => operadoras.find((o) => o.slug === slug);
export const operadoraPath = (slug: string) => `${REEMBOLSO_PATH}/${slug}`;

/** Illustration on the hub and on every guide (copy in public/avaliacao/). */
export const REEMBOLSO_IMAGE = {
    src: "/avaliacao/reembolso.jpg",
    alt: "Ilustração de uma pessoa preenchendo um pedido em um notebook",
    width: 1408,
    height: 768,
    caption: "Ilustração: o pedido de reembolso é feito no aplicativo ou no site da operadora.",
};
