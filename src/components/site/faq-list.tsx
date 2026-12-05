"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";

/** Accordion em linhas finas (estilo editorial). O ícone + vira − ao abrir. */
export function FaqList({
  itens,
  abertoInicial = 0,
}: {
  itens: { p: string; r: string }[];
  abertoInicial?: number | null;
  /** Mantido por compatibilidade: o site inteiro é escuro. */
  escuro?: boolean;
}) {
  return (
    <AccordionPrimitive.Root
      defaultValue={abertoInicial === null ? [] : [abertoInicial]}
      className="flex flex-col border-t border-hair"
    >
      {itens.map((item, i) => (
        <AccordionPrimitive.Item
          key={item.p}
          value={i}
          className="border-b border-hair text-ice"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold">
              {item.p}
              <span aria-hidden="true" className="relative size-4 shrink-0 text-slate">
                <span className="absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 bg-current" />
                <span className="absolute top-0 left-1/2 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-300 ease-[var(--ease-step)] group-aria-expanded:scale-y-0" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-[var(--ease-step)] data-ending-style:h-0 data-starting-style:h-0">
            <p className="max-w-2xl pb-6 text-base leading-relaxed text-slate">{item.r}</p>
          </AccordionPrimitive.Panel>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
