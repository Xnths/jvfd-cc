// "Dúvidas antes da avaliação": static pages under /avaliacao-neuropsicologica/duvidas/<slug> answering what people
// ask before booking. Every text is the default of an <Editable k="avaliacao.duvidas.<slug>.<field>">; list keys are
// index based (section_<i>_p_<j>, faq_<i>_q…): add new items at the end.
//
// Same rules as avaliacoes.ts (CFP Res. 010/2005, 06/2019, 31/2022): no prices, no promised or predicted results,
// the evaluation "contribui para" a diagnosis made with the medical team, never name a psychological test (only
// "testes padronizados com parecer favorável no SATEPSI"), João is never called "neuropsicólogo" or "especialista".

import { AVALIACAO_PATH } from "./avaliacao-cta";
import type { ConditionReference } from "./avaliacoes";
import type { LandingImage } from "./service-landings";
import type { LandingTheme } from "@/lib/service-themes";

export type DuvidaSection = { title: string; paragraphs: string[]; bullets?: string[] };

export type Duvida = {
    slug: string;
    card: { title: string; description: string };
    metaTitle: string;
    metaDescription: string;
    /** The question, as the H1. */
    h1: string;
    /** Direct answer shown first, in the hero. */
    answer: string;
    theme: LandingTheme;
    image: LandingImage;
    steps?: { title: string; text: string }[];
    stepsTitle?: string;
    sections: DuvidaSection[];
    /** Show the "O que levar" checklist (shared copy with the condition pages). */
    bring?: boolean;
    /** Show the "Ainda não tem pedido médico?" band. */
    noReferral?: boolean;
    /** One neutral line with the emergency numbers. */
    crisisLine?: string;
    faq: { question: string; answer: string }[];
    references: ConditionReference[];
    related: { href: string; text: string }[];
};

export const DUVIDAS_PATH = `${AVALIACAO_PATH}/duvidas`;
export const duvidaPath = (slug: string) => `${DUVIDAS_PATH}/${slug}`;

export const DUVIDAS_HUB = {
    metaTitle: "Dúvidas sobre a avaliação neuropsicológica | João Fernandes",
    metaDescription:
        "Recebeu um encaminhamento, o médico pediu um teste específico ou tem medo do resultado? Respostas diretas sobre a avaliação neuropsicológica com João Vitor Fernandes, CRP 06/157908.",
    h1: "Dúvidas antes da avaliação neuropsicológica",
    lead: "Respostas para as perguntas que mais aparecem antes da primeira sessão. Se a sua dúvida não estiver aqui, pergunte pelo WhatsApp.",
    blockTitle: "Dúvidas antes de começar",
};

const CFP_31_2022: ConditionReference = {
    text: "Conselho Federal de Psicologia. Resolução CFP nº 31, de 15 de dezembro de 2022: estabelece diretrizes para a realização de avaliação psicológica no exercício profissional e regulamenta o SATEPSI. Brasília: CFP; 2022.",
};
const CFP_06_2019: ConditionReference = {
    text: "Conselho Federal de Psicologia. Resolução CFP nº 06, de 29 de março de 2019: institui regras para a elaboração de documentos escritos produzidos pela(o) psicóloga(o). Brasília: CFP; 2019.",
};
const CFP_ETICA: ConditionReference = {
    text: "Conselho Federal de Psicologia. Código de Ética Profissional do Psicólogo (Resolução CFP nº 010/2005). Brasília: CFP; 2005.",
};
const DONDERS: ConditionReference = {
    text: "Donders J. The incremental value of neuropsychological assessment: a critical review. Clin Neuropsychol. 2020;34(1):56-87.",
    doi: "10.1080/13854046.2019.1575471",
};

export const duvidas: Duvida[] = [
    {
        slug: "recebi-um-encaminhamento-para-avaliacao",
        card: { title: "Recebi um encaminhamento. E agora?", description: "O que fazer com o pedido médico, passo a passo, do primeiro contato à devolutiva." },
        metaTitle: "Recebi um encaminhamento para avaliação neuropsicológica: o que fazer? | SP",
        metaDescription:
            "Passo a passo depois do pedido médico: como agendar, quantas sessões são, o que levar, como funcionam o laudo e a devolutiva e como pedir reembolso. Presencial na Vila Madalena, SP.",
        h1: "Recebi um encaminhamento para avaliação. O que fazer?",
        answer:
            "Guarde o pedido médico, leia qual é a pergunta que o médico quer responder e envie uma foto dele pelo WhatsApp para agendar a primeira sessão. A partir daí, a avaliação segue um caminho com começo, meio e fim: entrevista, sessões de testes, laudo e devolutiva.",
        theme: "green",
        image: {
            src: "/avaliacao/encaminhamento.jpg",
            alt: "Ilustração de um médico sentado à mesa do consultório, olhando para a frente",
            width: 1408,
            height: 768,
            caption: "Ilustração: o encaminhamento costuma partir do médico que acompanha você.",
        },
        stepsTitle: "Passo a passo depois do encaminhamento",
        steps: [
            { title: "Leia o pedido", text: "Veja o motivo do encaminhamento (por exemplo, investigar atenção, memória ou aprendizagem). É essa pergunta que a avaliação vai responder." },
            { title: "Envie pelo WhatsApp", text: "Mande uma foto do pedido médico e conte em poucas linhas o que está acontecendo. João responde com as datas disponíveis." },
            { title: "Primeira sessão: entrevista", text: "Uma conversa sobre a sua história, a queixa, a escola ou o trabalho, a saúde e os remédios em uso. No caso de crianças, os responsáveis participam." },
            { title: "Sessões de avaliação", text: "Em geral são de 4 a 6 sessões de até 2 horas, presenciais, no consultório da Vila Madalena. O número exato depende da pergunta a responder." },
            { title: "Laudo e devolutiva", text: "Você recebe o laudo por escrito e uma sessão de devolutiva para explicar os resultados e as orientações, com tempo para perguntas." },
            { title: "Volta ao médico", text: "Leve o laudo à consulta de retorno. O diagnóstico e o tratamento são definidos pelo médico, com base também na avaliação." },
        ],
        sections: [
            {
                title: "O que é o encaminhamento",
                paragraphs: [
                    "O encaminhamento (ou pedido médico) é o documento em que o médico registra por que quer uma avaliação: uma dúvida sobre atenção, memória, linguagem, aprendizagem ou comportamento, por exemplo. Ele orienta o planejamento da avaliação e é exigido para começar.",
                    "Não é preciso ter um diagnóstico para ser encaminhado. Muitas vezes o objetivo da avaliação é justamente ajudar o médico a esclarecer uma dúvida.",
                ],
            },
            {
                title: "Plano de saúde e reembolso",
                paragraphs: [
                    "O atendimento é particular, sem convênio. Você recebe recibo para pedir reembolso ao seu plano, conforme as regras do seu contrato. O pedido médico também costuma ser pedido pela operadora.",
                ],
            },
        ],
        bring: true,
        noReferral: true,
        faq: [
            {
                question: "O encaminhamento tem prazo de validade?",
                answer: "Para começar a avaliação, o importante é que o pedido descreva o motivo do encaminhamento. Para reembolso, algumas operadoras pedem um pedido recente: confira no seu contrato ou no aplicativo do plano.",
            },
            {
                question: "Preciso fazer a avaliação com quem o médico indicou?",
                answer: "Não. O encaminhamento indica que a avaliação é necessária; você pode escolher o profissional, desde que seja psicólogo com registro ativo no Conselho Regional de Psicologia.",
            },
            {
                question: "A avaliação pode ser online?",
                answer: "Não. A avaliação com João é feita somente de forma presencial, no consultório da Vila Madalena, em São Paulo.",
            },
            {
                question: "Quem leva a criança às sessões?",
                answer: "Um responsável acompanha a criança e participa da entrevista inicial e da devolutiva. Relatórios da escola ajudam bastante, se houver.",
            },
        ],
        references: [CFP_31_2022, CFP_06_2019],
        related: [
            { href: AVALIACAO_PATH, text: "Como funciona a avaliação neuropsicológica" },
            { href: "/reembolso", text: "Guias de reembolso por operadora" },
            { href: "/perguntas/o-que-vem-no-laudo-de-uma-avaliacao-neuropsicologica", text: "O que vem no laudo" },
        ],
    },
    {
        slug: "medico-pediu-um-teste-especifico",
        card: { title: "O médico pediu um teste específico", description: "Por que a avaliação não se resume a um teste isolado, e o que o laudo responde." },
        metaTitle: "Meu médico pediu um teste específico: dá para fazer só esse? | Avaliação SP",
        metaDescription:
            "Por que a avaliação neuropsicológica investiga a queixa com um conjunto de testes, entrevista e observação, em vez de aplicar um teste isolado. Com base nas resoluções do CFP.",
        h1: "Meu médico pediu um teste específico. O João pode fazer só esse?",
        answer:
            "Não. João faz a avaliação de forma criteriosa: ele investiga a queixa que motivou o encaminhamento e escolhe o conjunto de testes necessário para compor o quadro e chegar a uma conclusão. Um teste aplicado sozinho não responde à pergunta do médico com segurança.",
        theme: "slate",
        image: {
            src: "/servicos/processo-terapeutico.jpg",
            alt: "Ilustração suave de duas poltronas cercadas por ícones de escuta, tempo e cuidado",
            width: 1024,
            height: 1024,
            caption: "Ilustração: a avaliação é um processo, não um teste isolado.",
        },
        sections: [
            {
                title: "Por que não um teste só",
                paragraphs: [
                    "Um teste mede uma parte do funcionamento, em um momento. Um resultado baixo pode ter muitas explicações: cansaço, ansiedade, sono ruim, dificuldade de linguagem, falta de familiaridade com a tarefa ou uma dificuldade de fato. Só quem olha o conjunto consegue separar uma coisa da outra.",
                    "Por isso as normas do Conselho Federal de Psicologia tratam a avaliação psicológica como um processo, que combina várias fontes de informação, e pedem que o documento final traga uma conclusão fundamentada nessas fontes.",
                ],
            },
            {
                title: "Como João monta a avaliação",
                paragraphs: [
                    "O ponto de partida é a pergunta do encaminhamento. A partir dela e da entrevista inicial, João planeja o que precisa ser investigado e escolhe os instrumentos.",
                ],
                bullets: [
                    "Entrevista com você (e com os responsáveis, no caso de crianças)",
                    "Testes padronizados com parecer favorável no SATEPSI, escolhidos para a queixa",
                    "Observação durante as sessões",
                    "Informações de exames, relatórios da escola ou de outros profissionais, quando houver",
                ],
            },
            {
                title: "O que dizer ao médico",
                paragraphs: [
                    "Você pode contar ao médico que a avaliação vai responder à pergunta dele, e que o laudo trará os resultados, a conclusão e as orientações. Se ele mencionou um teste, essa informação ajuda João a entender a dúvida, e o resultado sobre aquela função vai aparecer no laudo, junto com o restante.",
                ],
            },
        ],
        faq: [
            {
                question: "Fazer menos testes deixa a avaliação mais curta?",
                answer: "A duração depende da pergunta a responder. Em geral são de 4 a 6 sessões de até 2 horas. Cortar etapas pode deixar a conclusão sem base suficiente.",
            },
            {
                question: "Quais testes serão usados?",
                answer: "São testes padronizados com parecer favorável no SATEPSI, escolhidos para a sua queixa. Os nomes dos instrumentos não são divulgados antes, para não interferir nos resultados.",
            },
            {
                question: "E se eu já fiz algum teste antes?",
                answer: "Leve os laudos e relatórios anteriores. Eles ajudam no planejamento, e João avalia se algum instrumento não deve ser repetido por ter sido aplicado há pouco tempo.",
            },
        ],
        references: [CFP_31_2022, CFP_06_2019, DONDERS],
        related: [
            { href: AVALIACAO_PATH, text: "avaliação neuropsicológica" },
            { href: "/glossario/satepsi", text: "O que é o SATEPSI" },
            { href: "/perguntas/quem-pode-fazer-avaliacao-neuropsicologica", text: "Quem pode fazer avaliação neuropsicológica" },
        ],
    },
    {
        slug: "tenho-medo-do-resultado",
        card: { title: "Tenho medo do resultado", description: "O que o resultado mostra, o que ele não diz e como é a devolutiva." },
        metaTitle: "Tenho medo do resultado da avaliação neuropsicológica: o que fazer?",
        metaDescription:
            "É comum sentir receio antes de uma avaliação. Entenda o que o resultado mostra e o que não diz, como é a devolutiva, o sigilo e quem decide o diagnóstico.",
        h1: "Tenho medo do resultado. O que fazer?",
        answer:
            "Sentir receio é comum e faz sentido. Ajuda saber que o resultado descreve como você funciona hoje, com pontos fortes e dificuldades, e que ele é explicado com calma na devolutiva, com espaço para todas as suas perguntas.",
        theme: "teal",
        image: {
            src: "/avaliacao/medo-do-resultado.jpg",
            alt: "Ilustração de um homem sentado em uma poltrona conversando com uma psicóloga em um consultório",
            width: 1408,
            height: 768,
            caption: "Ilustração: a devolutiva é uma conversa, não a leitura de uma nota.",
        },
        sections: [
            {
                title: "O que o resultado é, e o que não é",
                paragraphs: [
                    "O resultado é uma descrição do seu funcionamento em áreas como atenção, memória, linguagem e funções executivas, comparado com pessoas da mesma idade e escolaridade. Ele mostra também o que funciona bem, e isso costuma ser útil para pensar em estratégias.",
                    "O resultado não é uma nota sobre quem você é, nem uma previsão do seu futuro. O diagnóstico é definido pelo médico, que considera a avaliação junto com a consulta e os exames.",
                ],
            },
            {
                title: "Como é a devolutiva",
                paragraphs: [
                    "Na devolutiva, João explica os resultados em linguagem simples, mostra o que eles significam no dia a dia e apresenta as orientações. Você pode levar perguntas por escrito e trazer alguém de confiança, se quiser.",
                    "Se alguma parte gerar dúvida depois, ela pode ser retomada. Saber o que está acontecendo costuma abrir caminhos: orientação, adaptações na escola ou no trabalho, acompanhamento médico ou psicoterapia, conforme o caso.",
                ],
            },
            {
                title: "Sigilo",
                paragraphs: [
                    "Tudo o que é dito e os resultados ficam protegidos pelo sigilo profissional previsto no Código de Ética do psicólogo. O laudo é entregue a você (ou aos responsáveis, no caso de crianças), e é você quem decide a quem mostrá-lo.",
                ],
            },
            {
                title: "Se o medo estiver atrapalhando",
                paragraphs: [
                    "Se a ansiedade estiver adiando a avaliação há muito tempo, vale conversar sobre isso antes. Você pode contar pelo WhatsApp o que preocupa: entender como as sessões funcionam já diminui boa parte da incerteza.",
                ],
            },
        ],
        crisisLine: "Se você estiver em sofrimento intenso agora, ligue para o CVV no 188 (gratuito, 24 horas) ou para o SAMU no 192.",
        faq: [
            {
                question: "E se o resultado não mostrar nada?",
                answer: "Um resultado dentro do esperado também é uma resposta: ajuda o médico a descartar hipóteses e a procurar outras explicações para a queixa.",
            },
            {
                question: "O resultado pode mudar com o tempo?",
                answer: "Pode. A avaliação retrata um momento. Em algumas situações o médico pede uma reavaliação depois de um tempo, para comparar.",
            },
            {
                question: "Posso desistir no meio?",
                answer: "Sim. A participação é sempre voluntária. Se algo estiver difícil, fale com João: muitas vezes dá para ajustar o ritmo das sessões.",
            },
        ],
        references: [CFP_06_2019, CFP_ETICA],
        related: [
            { href: "/glossario/devolutiva", text: "O que é a devolutiva" },
            { href: AVALIACAO_PATH, text: "avaliação neuropsicológica" },
            { href: "/psicoterapia", text: "Psicoterapia" },
        ],
    },
];

export function getDuvida(slug: string) {
    return duvidas.find((d) => d.slug === slug);
}
