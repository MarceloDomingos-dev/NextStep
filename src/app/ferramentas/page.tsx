import type { Metadata } from "next";
import { absoluta } from "@/lib/asset";
import { PageHero } from "@/components/site/page-hero";
import { GradeFerramentas } from "@/components/ferramentas/card";
import { avisoDiagnostico, avisoPrivacidade, secaoFerramentas } from "@/content/ferramentas";

export const metadata: Metadata = {
  title: "Ferramentas gratuitas de diagnóstico",
  description: "Três ferramentas gratuitas para estimar o custo das planilhas, mapear tarefas manuais e simular o retorno de uma automação.",
  alternates: { canonical: absoluta("/ferramentas/") },
  openGraph: { url: absoluta("/ferramentas/"), title: "Ferramentas gratuitas · Next Step" },
};

export default function FerramentasPage() {
  return (
    <>
      <PageHero trilha="Ferramentas gratuitas" eyebrow={secaoFerramentas.rotulo} titulo={secaoFerramentas.titulo} subtitulo={secaoFerramentas.apoio} />
      <section className="section bg-ink pt-12 lg:pt-16">
        <div className="container-ns">
          <GradeFerramentas />
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-slate">
            {avisoDiagnostico} {avisoPrivacidade}
          </p>
        </div>
      </section>
    </>
  );
}
