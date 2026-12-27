import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/site/page-hero";
import { GradeFerramentas } from "@/components/ferramentas/card";
import { ferramentas, type FerramentaId } from "@/content/ferramentas";
import { absoluta } from "@/lib/asset";

const achar = (id: FerramentaId) => ferramentas.find((f) => f.id === id)!;

export function metadataFerramenta(id: FerramentaId): Metadata {
  const f = achar(id);
  return {
    title: f.tituloPlano,
    description: f.seo,
    alternates: { canonical: absoluta(f.href) },
    openGraph: { url: absoluta(f.href), title: `${f.tituloPlano} · Next Step` },
  };
}

/** Topo da página, a ferramenta e as outras duas ferramentas ao final. */
export function PageFerramenta({ id, eyebrow, children }: { id: FerramentaId; eyebrow: string; children: ReactNode }) {
  const f = achar(id);
  return (
    <>
      <PageHero trilha={f.tituloPlano} eyebrow={eyebrow} titulo={f.tituloPlano} subtitulo={f.descricao} />
      <section className="section bg-ink pt-12 lg:pt-16" aria-label={f.tituloPlano}>
        <div className="container-ns">{children}</div>
      </section>
      <section className="tema-claro border-t border-hair bg-ink py-16 lg:py-24" aria-labelledby="outras">
        <div className="container-ns">
          <h2 id="outras" className="h-section text-ice">
            Outras ferramentas gratuitas
          </h2>
          <div className="mt-10">
            <GradeFerramentas exceto={id} />
          </div>
        </div>
      </section>
    </>
  );
}
