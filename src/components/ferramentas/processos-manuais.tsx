"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { CtaResultado, Ferramenta, Rotulo } from "@/components/ferramentas/base";
import { processos, tarefasManuais } from "@/content/ferramentas";
import { cn } from "@/lib/utils";

export function ProcessosManuais() {
  const [marcadas, setMarcadas] = useState<string[]>([]);
  const n = marcadas.length;
  const faixa = processos.faixas.find((f) => n <= f.max)!;
  const lista = tarefasManuais.filter((t) => marcadas.includes(t.id));

  const mensagem =
    n > 0
      ? `Olá! Vim pelo site da Next Step e fiz o diagnóstico "Quais processos rodam sozinhos". Marquei ${n} de ${tarefasManuais.length} tarefas feitas à mão: ${lista.map((t) => t.rotulo.toLowerCase()).join(", ")}. Quero conversar sobre esse resultado.`
      : "Olá! Vim pelo site da Next Step e quero conversar sobre as tarefas manuais da minha empresa.";

  return (
    <Ferramenta
      premissas={processos.premissas}
      entrada={
        <fieldset className="min-w-0">
          <legend className="text-[0.9375rem] font-semibold text-ice">Marque o que a equipe faz à mão hoje</legend>
          <ul className="mt-4 flex flex-col gap-2.5">
            {tarefasManuais.map((t) => {
              const on = marcadas.includes(t.id);
              return (
                <li key={t.id}>
                  <label
                    className={cn(
                      "flex min-h-14 cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand",
                      on ? "border-brand bg-brand-tint" : "border-hair-2 bg-ink-0 hover:border-white/25",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => setMarcadas((m) => (on ? m.filter((x) => x !== t.id) : [...m, t.id]))}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border", on ? "border-brand bg-brand text-[#040b16]" : "border-hair-2")}
                    >
                      {on && <Check className="size-3.5" strokeWidth={3} />}
                    </span>
                    <span>
                      <span className="block font-semibold text-ice">{t.rotulo}</span>
                      <span className="block text-sm text-slate">{t.dica}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      }
      resultado={
        <>
          <Rotulo>Diagnóstico</Rotulo>
          <p className="mono mt-3 font-display text-5xl font-bold tracking-[-0.02em]">
            {n} <span className="text-2xl font-semibold text-[#0b2545]/70">de {tarefasManuais.length}</span>
          </p>
          <p className="mt-1 text-sm text-[#0b2545]/75">tarefas candidatas à automação</p>
          <h2 className="mt-5 font-display text-xl font-bold">{faixa.titulo}</h2>
          <p className="mt-1.5 leading-relaxed text-[#0b2545]/85">{faixa.texto}</p>
          {n > 0 && (
            <div className="mt-6 border-t border-[#0b2545]/15 pt-5">
              <h2 className="font-display text-lg font-bold">Roteiro curto de levantamento</h2>
              <ol className="mt-3 flex flex-col gap-2.5 leading-relaxed">
                {processos.roteiro.map((p, i) => (
                  <li key={p} className="flex gap-3">
                    <span className="mono mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-xs font-bold text-white">{i + 1}</span>
                    <span className="text-[#0b2545]/90">{p}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          <CtaResultado mensagem={mensagem} ferramenta="processos_manuais" />
        </>
      }
    />
  );
}
