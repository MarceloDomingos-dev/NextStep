import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ferramentas, secaoFerramentas } from "@/content/ferramentas";

/** Card de uma ferramenta: fundo escuro, selo, título em duas linhas, "Você recebe" e link. */
export function CardFerramenta({ f }: { f: (typeof ferramentas)[number] }) {
  return (
    <article className="tema-escuro group relative isolate flex h-full flex-col overflow-hidden rounded-[14px] border border-hair-2 bg-ink-0 p-6 transition-colors hover:border-white/25 lg:p-7">
      {/* Fundo: a mesma grade e o mesmo degradê usados nos topos das páginas. */}
      <div aria-hidden="true" className="grid-dark absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_100%_0%,rgba(16,32,58,0.9),transparent_60%)]"
      />

      <span className="inline-flex w-fit items-center gap-2 rounded-md border border-hair-2 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-body">
        <span aria-hidden="true" className="size-1.5 bg-brand" />
        {secaoFerramentas.selo}
      </span>

      <h3 className="mt-7 font-display text-[1.625rem] leading-[1.12] font-bold tracking-[-0.02em] text-ice">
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
