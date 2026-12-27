import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { resolve } from "@/content/agencia";
import { absoluta, asset } from "@/lib/asset";
import { PageHero } from "@/components/site/page-hero";
import { CtaFinal } from "@/components/site/cta-final";
import { WhatsAppLink } from "@/components/site/whatsapp";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "O que resolvemos",
  description: "Software sob medida, sites e páginas de conversão e automação empresarial, começando pelo processo real da sua empresa.",
  alternates: { canonical: absoluta("/solucoes/") },
  openGraph: { url: absoluta("/solucoes/"), title: "O que resolvemos · Next Step" },
};

function CartaoSolucao({ item, indice, grande }: { item: (typeof resolve.itens)[number]; indice: number; grande?: boolean }) {
  return (
    <article
      className={cn(
        "tema-escuro group relative isolate flex flex-col justify-end overflow-hidden rounded-[18px] border border-hair-2 bg-ink-0",
        grande ? "min-h-[28rem] lg:col-span-7 lg:row-span-2 lg:min-h-[40rem]" : "min-h-[19rem] lg:col-span-5",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/imagens/solucao-${item.id}.jpg`)} alt="" width={960} height={640} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#040b16] via-[#040b16]/70 to-transparent" />
      <div className={cn("p-6", grande && "lg:p-9")}>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#e4eefb] py-1 pr-3.5 pl-1 text-xs font-bold text-[#0b2545]">
          <span className="mono flex size-6 items-center justify-center rounded-full bg-brand text-[0.6875rem] text-[#040b16]">0{indice + 1}</span>
          {item.selo}
        </span>
        <h2 className={cn("mt-4 max-w-xl font-display leading-[1.15] font-bold tracking-[-0.015em] text-ice", grande ? "text-2xl lg:text-[2.125rem]" : "text-xl lg:text-2xl")}>
          {item.titulo}
        </h2>
        <div className="mt-5 flex flex-col gap-2 border-t border-white/15 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate">{item.linha}</p>
          <WhatsAppLink
            mensagem={item.mensagem}
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#bcd6ff] after:absolute after:inset-0 after:content-[''] hover:text-white"
            ariaLabel={`${item.link}: abre o WhatsApp`}
          >
            {item.link}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}

export default function SolucoesPage() {
  return (
    <>
      <PageHero trilha="O que resolvemos" eyebrow={resolve.rotulo} titulo={resolve.titulo} subtitulo={resolve.subtitulo} />
      <section className="section bg-ink pt-12 lg:pt-16" aria-label="Frentes de trabalho">
        <div className="container-ns grid gap-5 lg:grid-cols-12">
          {resolve.itens.map((item, i) => (
            <CartaoSolucao key={item.id} item={item} indice={i} grande={i === 0} />
          ))}
        </div>
      </section>
      <CtaFinal titulo="Qual processo da sua empresa ainda roda na mão?" mensagem="Olá! Vim pelo site da Next Step e quero conversar sobre os processos da minha empresa." />
    </>
  );
}
