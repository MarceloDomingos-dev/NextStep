"use client";

import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { WhatsAppLink } from "@/components/site/whatsapp";
import { buttonVariants } from "@/components/ui/button";
import { avisoDiagnostico, avisoPrivacidade } from "@/content/ferramentas";
import { cn } from "@/lib/utils";

/** Campo numérico com rótulo, apoio e unidade. Aceita vírgula (inputMode decimal). */
export function Campo({
  id,
  rotulo,
  apoio,
  valor,
  onChange,
  prefixo,
  sufixo,
  placeholder,
}: {
  id: string;
  rotulo: string;
  apoio?: string;
  valor: string;
  onChange: (v: string) => void;
  prefixo?: string;
  sufixo?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-semibold text-ice">
        {rotulo}
      </label>
      {apoio && (
        <p id={`${id}-apoio`} className="mt-1 text-sm text-slate">
          {apoio}
        </p>
      )}
      <div className="mt-2 flex items-stretch overflow-hidden rounded-lg border border-hair-2 bg-ink-0 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
        {prefixo && <span className="flex items-center border-r border-hair px-3 text-sm text-slate-2">{prefixo}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={valor}
          placeholder={placeholder}
          aria-describedby={apoio ? `${id}-apoio` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className="mono h-12 min-w-0 flex-1 bg-transparent px-3 text-base text-ice outline-none placeholder:text-slate-2"
        />
        {sufixo && <span className="flex items-center border-l border-hair px-3 text-sm text-slate-2">{sufixo}</span>}
      </div>
    </div>
  );
}

/** Estrutura comum: entrada à esquerda, resultado e premissas à direita, aviso de diagnóstico. */
export function Ferramenta({ entrada, resultado, premissas }: { entrada: ReactNode; resultado: ReactNode; premissas: readonly string[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="panel p-6 lg:col-span-6 lg:p-8">{entrada}</div>
      <div className="flex flex-col gap-6 lg:col-span-6">
        <div aria-live="polite" className="rounded-[14px] bg-[#e4eefb] p-6 text-[#0b2545] lg:p-8">
          {resultado}
        </div>
        <div className="panel p-6">
          <h2 className="text-[0.6875rem] font-bold tracking-[0.14em] text-slate uppercase">Premissas da estimativa</h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-[0.9375rem] leading-relaxed text-body">
            {premissas.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 bg-brand-light" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="lg:col-span-12">
        <p className="border-t border-hair pt-5 text-sm leading-relaxed text-slate">
          {avisoDiagnostico} {avisoPrivacidade}
        </p>
      </div>
    </div>
  );
}

export function Rotulo({ children }: { children: ReactNode }) {
  return <p className="text-[0.6875rem] font-bold tracking-[0.14em] text-[#1d4f91] uppercase">{children}</p>;
}

/** CTA do fim de cada ferramenta: abre o WhatsApp com a mensagem sobre o resultado. */
export function CtaResultado({ mensagem, ferramenta }: { mensagem: string; ferramenta: string }) {
  return (
    <div className="mt-6 border-t border-[#0b2545]/15 pt-5">
      <WhatsAppLink
        mensagem={mensagem}
        params={{ origem: `ferramenta_${ferramenta}` }}
        className={cn(buttonVariants({ variant: "brand", size: "pill" }), "w-full sm:w-auto")}
        ariaLabel="Conversar sobre este resultado: abre o WhatsApp"
      >
        <MessageCircle aria-hidden="true" className="size-4" />
        Conversar sobre este resultado
      </WhatsAppLink>
      <p className="mt-3 text-sm text-[#0b2545]/75">
        Abre o WhatsApp (31) 99820-9953 com uma mensagem pronta. Só é enviada se você tocar em enviar.
      </p>
    </div>
  );
}
