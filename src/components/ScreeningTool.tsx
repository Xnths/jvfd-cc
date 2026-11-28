"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FREQUENCY, type Screening } from "@/content/screening";
import { WhatsappCtaButton } from "@/components/WhatsappCta";

const NEXT_MESSAGE = "Olá! Gostaria de agendar uma primeira conversa. Vi o site e gostaria de saber mais.";

/**
 * Self-report screening. Answers live in this component's state only: nothing is stored, sent or tracked
 * (`ph-no-capture` keeps PostHog autocapture away from the answers). The only event is the next-step WhatsApp
 * button (`schedule_click`, source `tool_result_cta`): its message and beacon never carry the score or the answers.
 */
export function ScreeningTool({ tool }: { tool: Screening }) {
    const [answers, setAnswers] = useState<(number | null)[]>(() => tool.items.map(() => null));
    const [done, setDone] = useState(false);
    const top = useRef<HTMLDivElement>(null);
    // After "Ver resultado" / "Refazer", bring the tool's top (the score, or the first question) into view; on a
    // phone the page top is the title and note, which pushed the score off screen.
    const [scrollKey, setScrollKey] = useState(0);
    useEffect(() => {
        if (scrollKey) top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, [scrollKey]);
    const complete = answers.every((a) => a !== null);
    const score = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
    const band = tool.bands.find((b) => score <= b.max) ?? tool.bands[tool.bands.length - 1];
    const flagged = tool.safetyItem !== undefined && (answers[tool.safetyItem] ?? 0) > 0;

    const reset = () => {
        setAnswers(tool.items.map(() => null));
        setDone(false);
        setScrollKey((n) => n + 1);
    };

    return (
        <div ref={top} className="ph-no-capture" data-ph-no-capture>
            {!done ? (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (complete) {
                            setDone(true);
                            setScrollKey((n) => n + 1);
                        }
                    }}
                    className="space-y-6"
                >
                    <p className="text-lg text-slate-700">{tool.intro}</p>
                    {tool.items.map((item, i) => (
                        <fieldset key={i} className="rounded-xl border border-slate-200 p-4">
                            <legend className="px-1 text-base font-medium text-slate-900">{i + 1}. {item}</legend>
                            <div className="mt-2 grid gap-2 sm:grid-cols-4">
                                {FREQUENCY.map((f) => (
                                    <label key={f.value} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-base sm:text-sm ${answers[i] === f.value ? "border-green-600 bg-green-50 text-green-900" : "border-slate-200 hover:bg-slate-50"}`}>
                                        <input type="radio" name={`q${i}`} className="h-5 w-5 shrink-0 accent-green-700 sm:h-4 sm:w-4" checked={answers[i] === f.value} onChange={() => setAnswers((a) => a.map((v, j) => (j === i ? f.value : v)))} />
                                        {f.label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    ))}
                    <button type="submit" disabled={!complete} className="w-full sm:w-auto rounded-md bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-slate-300">
                        Ver resultado
                    </button>
                    {!complete && <p className="text-sm text-slate-500">Responda todas as perguntas para ver o resultado.</p>}
                </form>
            ) : (
                <div className="space-y-5" role="status">
                    {flagged && (
                        <div role="alert" className="rounded-xl border-2 border-red-600 bg-red-50 p-5 text-red-900">
                            <p className="text-lg font-bold">Você marcou pensamentos de se machucar ou de que seria melhor estar morto(a).</p>
                            <p className="mt-2">Você não precisa passar por isso sozinho(a). Fale agora com alguém: ligue <a href="tel:188" className="font-bold underline">188 (CVV, 24 horas, gratuito)</a> ou <a href="tel:192" className="font-bold underline">192 (SAMU)</a>, ou vá à UPA ou ao pronto-socorro mais próximo. Se puder, avise uma pessoa de confiança.</p>
                        </div>
                    )}
                    <div className="rounded-xl border border-slate-200 p-5">
                        <p className="text-sm uppercase tracking-widest text-slate-500">Pontuação</p>
                        <p className="text-5xl font-bold text-slate-900">{score}</p>
                        <p className="mt-1 text-xl font-semibold text-green-800">{band.label}</p>
                        <p className="mt-3 text-slate-700">{band.note}</p>
                    </div>
                    <p className="text-sm text-slate-600">Este questionário é uma triagem e não faz diagnóstico. Só um profissional de saúde mental pode avaliar o que está acontecendo com você. O resultado não foi guardado nem enviado a ninguém.</p>
                    <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5 md:p-6">
                        <h2 className="font-serif text-xl font-semibold text-slate-900 mb-2">Quer conversar sobre como tem se sentido?</h2>
                        <p className="mb-4 text-slate-700">
                            João Vitor Fernandes (CRP 06/157908) atende adultos em{" "}
                            <Link href="/psicoterapia" className="font-semibold text-teal-800 underline">psicoterapia</Link>, online ou presencial na Vila Madalena (SP). A mensagem abaixo não inclui o seu resultado.
                        </p>
                        <WhatsappCtaButton message={NEXT_MESSAGE} source="tool_result_cta" textKey="tools.next.button" text="Agendar uma primeira conversa" btnClass="bg-teal-700 hover:bg-teal-800 text-white focus-visible:ring-teal-500" size="responsive" />
                    </div>
                    <button type="button" onClick={reset} className="min-h-11 rounded-md border border-slate-300 px-5 py-2.5 text-base sm:text-sm font-medium hover:bg-slate-50">Refazer</button>
                </div>
            )}
        </div>
    );
}
