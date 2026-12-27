"use client";

import { useState } from "react";
import { Campo, CtaResultado, Ferramenta, Rotulo } from "@/components/ferramentas/base";
import { planilhas } from "@/content/ferramentas";
import { brl, custoPlanilhas, lerNumero, num } from "@/lib/ferramentas";

export function CustoPlanilhas() {
  const [qtd, setQtd] = useState(String(planilhas.padraoPlanilhas));
  const [horas, setHoras] = useState<string[]>(Array(planilhas.maxPlanilhas).fill(""));
  const [valorHora, setValorHora] = useState("");

  const n = Math.min(planilhas.maxPlanilhas, Math.max(0, Math.floor(lerNumero(qtd) ?? 0)));
  const lidas = horas.slice(0, n).map((h) => lerNumero(h) ?? 0);
  const vh = lerNumero(valorHora);
  const temHoras = lidas.some((h) => h > 0);
  const pronto = temHoras && vh !== null && vh > 0;
  const r = pronto ? custoPlanilhas(lidas, vh) : null;

  const mensagem = r
    ? `Olá! Vim pelo site da Next Step e fiz a estimativa "Quanto custam suas planilhas". Informei ${n} ${n === 1 ? "planilha" : "planilhas"}, ${num(r.horasSemana)} h por semana no total e hora de ${brl(vh!)}. O resultado estimado foi ${num(r.horasMes)} h por mês, cerca de ${brl(r.custoMes)} por mês. Quero conversar sobre esse resultado.`
    : "Olá! Vim pelo site da Next Step e quero conversar sobre o tempo que minha equipe gasta com planilhas.";

  return (
    <Ferramenta
      premissas={planilhas.premissas}
      entrada={
        <div className="flex flex-col gap-6">
          <Campo id="qtd" rotulo="Quantas planilhas a equipe usa no dia a dia?" apoio={`De 1 a ${planilhas.maxPlanilhas}.`} valor={qtd} onChange={setQtd} placeholder="3" />
          {n > 0 && (
            <fieldset className="min-w-0">
              <legend className="text-[0.9375rem] font-semibold text-ice">Horas por semana em cada planilha</legend>
              <p className="mt-1 text-sm text-slate">Some o tempo de {planilhas.atividades}.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {Array.from({ length: n }, (_, i) => (
                  <div key={i}>
                    <label htmlFor={`h${i}`} className="sr-only">
                      Horas por semana na planilha {i + 1}
                    </label>
                    <div className="flex items-stretch overflow-hidden rounded-lg border border-hair-2 bg-ink-0 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
                      <span className="flex items-center border-r border-hair px-3 text-sm text-slate-2">Planilha {i + 1}</span>
                      <input
                        id={`h${i}`}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="0"
                        value={horas[i]}
                        onChange={(e) => setHoras((h) => h.map((v, j) => (j === i ? e.target.value : v)))}
                        className="mono h-12 min-w-0 flex-1 bg-transparent px-3 text-base text-ice outline-none placeholder:text-slate-2"
                      />
                      <span className="flex items-center border-l border-hair px-3 text-sm text-slate-2">h/sem</span>
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>
          )}
          <Campo id="vh" rotulo="Valor da hora da equipe" apoio="Custo médio de uma hora de quem faz esse trabalho." prefixo="R$" sufixo="/hora" valor={valorHora} onChange={setValorHora} placeholder="40" />
        </div>
      }
      resultado={
        r ? (
          <>
            <Rotulo>Estimativa</Rotulo>
            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-[#0b2545]/75">Horas por mês</dt>
                <dd className="mono font-display text-4xl font-bold tracking-[-0.02em]">{num(r.horasMes)} h</dd>
              </div>
              <div>
                <dt className="text-sm text-[#0b2545]/75">Custo estimado por mês</dt>
                <dd className="mono font-display text-4xl font-bold tracking-[-0.02em]">{brl(r.custoMes)}</dd>
              </div>
            </dl>
            <p className="mono mt-4 text-sm text-[#0b2545]/80">
              {num(r.horasSemana)} h por semana × 4,33 semanas × {brl(vh!)} por hora. No ano: {brl(r.custoAno)}.
            </p>
            <div className="mt-6 border-t border-[#0b2545]/15 pt-5">
              <h2 className="font-display text-xl font-bold">{planilhas.pergunta}</h2>
              <p className="mt-2 leading-relaxed text-[#0b2545]/85">{planilhas.perguntaApoio}</p>
            </div>
            <CtaResultado mensagem={mensagem} ferramenta="custo_planilhas" />
          </>
        ) : (
          <>
            <Rotulo>Estimativa</Rotulo>
            <p className="mt-3 text-lg leading-relaxed">Informe as horas de ao menos uma planilha e o valor da hora para ver as horas por mês e o custo estimado.</p>
            <CtaResultado mensagem={mensagem} ferramenta="custo_planilhas" />
          </>
        )
      }
    />
  );
}
