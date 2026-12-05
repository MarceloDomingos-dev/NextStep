"use client";

import { useEffect, useState } from "react";
import { cursos, type Modalidade } from "@/content/cursos";
import { CourseCard, InCompanyCard } from "@/components/site/course-card";
import { cn } from "@/lib/utils";

const TODOS: Modalidade[] = ["Online", "In company", "Imersão Online"];
/** Só mostra filtros de formatos que têm curso. */
const FILTROS: ("Todos" | Modalidade)[] = ["Todos", ...TODOS.filter((m) => cursos.some((c) => c.modalidades.includes(m)))];
const slug = (f: string) => f.toLowerCase().replace(/\s+/g, "-");

export function Catalogo() {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("Todos");

  // O filtro fica no endereço (?modalidade=online) para poder ser compartilhado.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("modalidade");
    const achado = FILTROS.find((f) => slug(f) === q);
    if (achado) setFiltro(achado);
  }, []);

  const escolher = (f: (typeof FILTROS)[number]) => {
    setFiltro(f);
    const url = new URL(window.location.href);
    if (f === "Todos") url.searchParams.delete("modalidade");
    else url.searchParams.set("modalidade", slug(f));
    window.history.replaceState(null, "", url);
  };
  const ordenados = [...cursos].sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque));
  const lista = filtro === "Todos" ? ordenados : ordenados.filter((c) => c.modalidades.includes(filtro));

  return (
    <>
      <div role="group" aria-label="Filtrar por modalidade" className="flex flex-wrap gap-2">
        {FILTROS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filtro === f}
            onClick={() => escolher(f)}
            className={cn(
              "h-11 rounded-full border px-5 text-[0.9375rem] font-semibold transition-colors active:scale-[0.98]",
              filtro === f ? "border-brand bg-brand text-white" : "border-line bg-ink-2 hover:border-hair-2",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <h2 className="sr-only">Lista de cursos</h2>
      <p className="sr-only" role="status">
        {lista.length} {lista.length === 1 ? "curso" : "cursos"} em {filtro}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
        {lista.map((c) => (
          <li key={c.slug}>
            <CourseCard curso={c} />
          </li>
        ))}
        <li className={cn(lista.length % 3 === 0 && "lg:col-span-3", lista.length % 2 === 0 && "sm:max-lg:col-span-2")}>
          <InCompanyCard />
        </li>
      </ul>
    </>
  );
}
