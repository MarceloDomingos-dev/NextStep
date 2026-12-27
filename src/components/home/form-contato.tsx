"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { enviarLead } from "@/lib/leads";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { lerUtms } from "@/lib/utm";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const verbas = ["Ainda não invisto", "Até R$ 3 mil", "R$ 3 mil a R$ 10 mil", "R$ 10 mil a R$ 30 mil", "Acima de R$ 30 mil"];

const campo =
  "mt-2 h-12 w-full rounded-lg border border-hair-2 bg-ink px-4 text-[0.9375rem] text-ice outline-none transition-colors placeholder:text-slate-2 focus:border-brand";

/**
 * Formulário curto de diagnóstico. Envia para a planilha (se o Apps Script estiver configurado;
 * senão o lead fica na fila do navegador) e abre o WhatsApp comercial com os dados preenchidos,
 * para a conversa começar na hora.
 */
export function FormContato() {
  const [enviado, setEnviado] = useState(false);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const dados = {
      nome: String(f.get("nome") ?? "").trim(),
      empresa: String(f.get("empresa") ?? "").trim(),
      whatsapp: String(f.get("whatsapp") ?? "").trim(),
      verba: String(f.get("verba") ?? ""),
    };
    const texto =
      `Olá! Vim pelo site da Next Step e quero conversar sobre automatizar processos.\n` +
      `Nome: ${dados.nome}\nEmpresa: ${dados.empresa}\nWhatsApp: ${dados.whatsapp}\nInvestimento mensal em mídia: ${dados.verba}`;
    // Abre o WhatsApp antes do await para o navegador não bloquear a nova aba.
    window.open(whatsappLink(texto), "_blank", "noopener,noreferrer");
    track("lead_enviado", { origem: "form_home", verba: dados.verba });
    setEnviado(true);
    let utms = {};
    try {
      utms = lerUtms();
    } catch {
      /* sem UTMs */
    }
    await enviarLead({ ...dados, origem: "home-diagnostico", pagina: location.pathname, ...utms });
  }

  if (enviado) {
    return (
      <div className="panel p-7 lg:p-9" role="status">
        <p className="font-display text-xl font-semibold text-ice">Recebemos seus dados.</p>
        <p className="mt-2 text-slate">
          A conversa abriu no WhatsApp com as informações preenchidas. Se a janela não abriu, fale direto pelo número{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-ice underline underline-offset-4">
            (31) 99820-9953
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="panel grid gap-5 p-6 sm:grid-cols-2 lg:p-8">
      <label className="text-sm font-medium text-body">
        Nome
        <input name="nome" required autoComplete="name" className={campo} placeholder="Seu nome" />
      </label>
      <label className="text-sm font-medium text-body">
        Empresa
        <input name="empresa" required autoComplete="organization" className={campo} placeholder="Nome da empresa" />
      </label>
      <label className="text-sm font-medium text-body">
        WhatsApp
        <input
          name="whatsapp"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9()+\-\s]{10,}"
          title="Informe DDD e número"
          className={campo}
          placeholder="(31) 90000-0000"
        />
      </label>
      <label className="text-sm font-medium text-body">
        Investimento mensal em mídia
        <select name="verba" required defaultValue="" className={cn(campo, "appearance-none")}>
          <option value="" disabled>
            Selecione
          </option>
          {verbas.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-2">Seus dados são usados só para este contato. Sem spam.</p>
        <button type="submit" className={cn(buttonVariants({ variant: "brand", size: "pill" }), "group w-full sm:w-auto")}>
          Fale com a gente
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
