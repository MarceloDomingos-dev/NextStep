import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ferramentas, secaoFerramentas } from "@/content/ferramentas";
import { asset } from "@/lib/asset";

/** Card de uma ferramenta: fundo escuro, selo, título em duas linhas, "Você recebe" e link. */
export function CardFerramenta({ f }: { f: (typeof ferramentas)[number] }) {
  return (
    <article className="tema-escuro group relative isolate flex h-full flex-col overflow-hidden rounded-[14px] border border-hair-2 bg-ink-0 p-3 transition-colors hover:border-white/25">
      {/* Imagem de fundo escura (ilustração de escritório à noite, sem pessoas e sem texto). */}
      <div className="relative aspect-[3/2] overflow-hidden rounded-[10px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/imagens/ferramenta-${f.id}.jpg`)} alt="" width={960} height={640} loading="lazy" className="size-full object-cover" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#040b16]/70 px-3 py-1.5 text-xs font-semibold text-ice backdrop-blur-sm">
          <Clock aria-hidden="true" className="size-3.5" />
          {secaoFerramentas.selo}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pt-6 pb-3 lg:px-4">
      <h3 className="font-display text-[1.625rem] leading-[1.12] font-bold tracking-[-0.02em] text-ice">
        {f.titulo[0]}
        <br />
        {f.titulo[1]}
      </h3>
      <p className="mt-3 leading-relaxed text-slate">{f.descricao}</p>

      <div className="mt-6 rounded-[10px] bg-[#e4eefb] p-4 text-[#0b2545]">
        <p className="text-[0.6875rem] font-bold tracking-[0.14em] text-[#1d4f91] uppercase">Você recebe</p>
        <p className="mt-1.5 text-[0.9375rem] leading-snug font-medium">{f.recebe}</p>
      </div>

      <Link
        href={f.href}
        className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-6 text-[0.9375rem] font-semibold text-ice after:absolute after:inset-0 after:content-[''] hover:text-brand-light"
      >
        {f.link}
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
      </div>
    </article>
  );
}

export function GradeFerramentas({ exceto }: { exceto?: string }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {ferramentas
        .filter((f) => f.id !== exceto)
        .map((f) => (
          <li key={f.id}>
            <CardFerramenta f={f} />
          </li>
        ))}
    </ul>
  );
}
