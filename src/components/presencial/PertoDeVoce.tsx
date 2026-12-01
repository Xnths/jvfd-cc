import Link from "next/link";
import { Editable } from "@/edit/Editable";
import { Illustration } from "@/components/Illustration";

const IMAGE = { src: "/servicos/sessao-terapia.jpg", alt: "Ilustração de uma sessão de psicoterapia em um consultório", width: 1408, height: 768, caption: "Ilustração: atendimento presencial no consultório." };

// Local intent ("psicólogo perto de mim", "terapia de casal Vila Madalena/Pinheiros"): only places the office really
// serves. Facts come from clinic.ts (address, Linha 2-Verde station 4 min away). Never list a neighborhood João does
// not attend in.
const AREAS = ["Vila Madalena", "Sumarezinho", "Pinheiros", "Alto de Pinheiros", "Sumaré", "Perdizes"];

const SERVICES = [
    { href: "/psicoterapia", label: "Psicoterapia individual" },
    { href: "/terapia-de-casal", label: "Terapia de casal" },
    { href: "/avaliacao-neuropsicologica", label: "Avaliação neuropsicológica (somente presencial)" },
    { href: "/lgbtqia", label: "Psicólogo LGBTQIA+" },
];

export function PertoDeVoce() {
    return (
        <section className="py-16 md:py-20 bg-slate-50" id="perto-de-voce">
            <div className="container mx-auto max-w-4xl px-4">
                <Editable as="h2" k="presencial.near.title" className="font-serif text-2xl md:text-3xl font-semibold text-slate-900 mb-4">Psicólogo perto de você na Zona Oeste de São Paulo</Editable>
                <Editable as="p" k="presencial.near.text" multiline className="text-slate-700 leading-relaxed mb-6 max-w-2xl">
                    O consultório fica na Rua Harmonia, no Sumarezinho, a cerca de 4 minutos a pé da estação Vila Madalena do metrô (Linha 2-Verde). A mesma linha passa por Sumaré, Clínicas e pela Avenida Paulista, o que facilita a vinda de quem mora ou trabalha nessa região.
                </Editable>
                <ul className="mb-8 flex flex-wrap gap-2" aria-label="Bairros próximos">
                    {AREAS.map((a) => (
                        <li key={a} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700">{a}</li>
                    ))}
                </ul>
                <Illustration image={IMAGE} k="presencial.near.image" className="mb-8 max-w-2xl" />
                <h3 className="font-semibold text-slate-900 mb-3">Atendimentos presenciais no consultório</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                    {SERVICES.map((s) => (
                        <li key={s.href}>
                            <Link href={s.href} className="block rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-green-800 hover:border-green-600">{s.label} →</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
