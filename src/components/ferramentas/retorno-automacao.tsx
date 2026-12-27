"use client";

import { useState } from "react";
import { Campo, CtaResultado, Ferramenta, Rotulo } from "@/components/ferramentas/base";
import { retorno } from "@/content/ferramentas";
import { brl, descreverPrazo, lerNumero, num, retornoAutomacao } from "@/lib/ferramentas";

export function RetornoAutomacao() {
  const [horas, setHoras] = useState("");
  const [valorHora, setValorHora] = useState("");
  const [invest, setInvest] = useState("");

  const h = lerNumero(horas);
  const vh = lerNumero(valorHora);
  const inv = lerNumero(invest);
  const temEconomia = h !== null && h > 0 && vh !== null && vh > 0;
  const r = temEconomia ? retornoAutomacao(h, vh, inv ?? 0) : null;

  const mensagem = r
    ? `Olá! Vim pelo site da Next Step e fiz a simulação "Em quanto tempo a automação se paga". Informei ${num(h!)} h economizadas por semana, hora de ${brl(vh!)}${inv ? ` e investimento de ${brl(inv)}` : ""}. A estimativa deu economia de ${brl(r.economiaAno)} por ano${r.meses ? `, com retorno em ${descreverPrazo(r.meses)}` : ""}. Quero conversar sobre esse resultado.`
    : "Olá! Vim pelo site da Next Step e quero conversar sobre o retorno de automatizar tarefas da minha empresa.";

  return (
    <Ferramenta
      premissas={retorno.premissas}
      entrada={
        <div className="flex flex-col gap-6">
          <Campo id="h" rotulo="Horas economizadas por semana" apoio="Soma de todas as pessoas, depois de automatizada a tarefa." sufixo="h/sem" valor={horas} onChange={setHoras} placeholder="10" />
          <Campo id="vh" rotulo="Custo da hora" apoio="Custo médio de uma hora de quem faz o trabalho hoje." prefixo="R$" sufixo="/hora" valor={valorHora} onChange={setValorHora} placeholder="40" />
          <Campo id="inv" rotulo="Investimento considerado" apoio="O valor que você quer testar. É só um número para a conta, não um preço nosso." prefixo="R$" valor={invest} onChange={setInvest} placeholder="15.000" />
        </div>
      }
      resultado={
        r ? (
          <>
            <Rotulo>Estimativa</Rotulo>
            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-[#0b2545]/75">Economia por ano</dt>
                <dd className="mono font-display text-4xl font-bold tracking-[-0.02em]">{brl(r.economiaAno)}</dd>
              </div>
              <div>
                <dt className="text-sm text-[#0b2545]/75">Tempo de retorno</dt>
                <dd className="mono font-display text-4xl font-bold tracking-[-0.02em]">{r.meses ? descreverPrazo(r.meses) : "—"}</dd>
              </div>
            </dl>
            <p className="mono mt-4 text-sm text-[#0b2545]/80">
              {num(h!)} h × {brl(vh!)} × 52 semanas = {brl(r.economiaAno)} por ano, ou {brl(r.economiaMes)} por mês.
              {r.meses ? ` ${brl(inv!)} ÷ ${brl(r.economiaMes)} por mês.` : ""}
            </p>
            {!r.meses && <p className="mt-3 text-[#0b2545]/85">Informe um investimento para calcular o tempo de retorno.</p>}
            <p className="mt-5 border-t border-[#0b2545]/15 pt-4 leading-relaxed text-[#0b2545]/85">{retorno.aviso}</p>
            <CtaResultado mensagem={mensagem} ferramenta="retorno_automacao" />
          </>
        ) : (
          <>
            <Rotulo>Estimativa</Rotulo>
            <p className="mt-3 text-lg leading-relaxed">Informe as horas economizadas e o custo da hora para ver a economia anual. Com um investimento, aparece também o tempo de retorno.</p>
            <CtaResultado mensagem={mensagem} ferramenta="retorno_automacao" />
          </>
        )
      }
    />
  );
}
