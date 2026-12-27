/**
 * Mockups ilustrativos (HTML + SVG, sem imagem). Os números são exemplos de layout,
 * NÃO são dados de cliente: cada mockup leva o selo "Exemplo ilustrativo".
 */
import { cn } from "@/lib/utils";

function Selo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-hair px-2 py-0.5 text-[0.6875rem] font-medium tracking-wide text-slate-2",
        className,
      )}
    >
      Exemplo ilustrativo
    </span>
  );
}

function Janela({ titulo, children, className }: { titulo: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-hair-2 bg-ink-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-hair px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-white/10" />
            <i className="size-2.5 rounded-full bg-white/10" />
            <i className="size-2.5 rounded-full bg-white/10" />
          </span>
          <span className="truncate text-xs font-medium text-slate">{titulo}</span>
        </div>
        <Selo />
      </div>
      {children}
    </div>
  );
}

/* ---------------- Dashboard de performance (hero) ---------------- */

const receita = [22, 26, 24, 31, 29, 35, 38, 36, 42, 45, 43, 50, 54, 58];
const invest = [12, 13, 13, 14, 14, 15, 15, 15, 16, 16, 16, 17, 17, 18];

function caminho(serie: number[], w: number, h: number, max: number) {
  const passo = w / (serie.length - 1);
  return serie.map((v, i) => `${i === 0 ? "M" : "L"}${(i * passo).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`).join(" ");
}

export function DashboardMockup({ className }: { className?: string }) {
  const W = 520;
  const H = 150;
  const max = 64;
  const kpis = [
    { rotulo: "Investimento", valor: "R$ 18.400", delta: "+6%", bom: true },
    { rotulo: "Receita atribuída", valor: "R$ 103.000", delta: "+21%", bom: true },
    { rotulo: "ROAS", valor: "5,6x", delta: "+0,8", bom: true },
    { rotulo: "CPA", valor: "R$ 31,20", delta: "-12%", bom: true },
  ];
  return (
    <figure className={className} aria-label="Exemplo ilustrativo de painel de performance de campanhas">
      <Janela titulo="Performance · últimos 30 dias">
        <div className="grid grid-cols-2 border-b border-hair sm:grid-cols-4">
          {kpis.map((k, i) => (
            <div key={k.rotulo} className={cn("px-4 py-4", i % 2 === 1 && "border-l border-hair", i >= 2 && "border-t border-hair sm:border-t-0", i === 2 && "sm:border-l")}>
              <p className="text-[0.6875rem] font-medium tracking-wide text-slate-2 uppercase">{k.rotulo}</p>
              <p className="mono mt-1.5 font-display text-lg font-semibold text-ice lg:text-xl">{k.valor}</p>
              <p className="mono mt-0.5 text-xs font-medium text-ok">{k.delta}</p>
            </div>
          ))}
        </div>
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center justify-between text-xs text-slate">
            <span>Receita x investimento</span>
            <span className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <i aria-hidden="true" className="h-0.5 w-3 bg-brand-light" /> Receita
              </span>
              <span className="flex items-center gap-1.5">
                <i aria-hidden="true" className="h-0.5 w-3 bg-slate-2" /> Investimento
              </span>
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 6}`} className="mt-3 h-auto w-full" aria-hidden="true" focusable="false">
            {[0.25, 0.5, 0.75].map((f) => (
              <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}
            <line x1="0" x2={W} y1={H} y2={H} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <path d={`${caminho(receita, W, H, max)} L${W} ${H} L0 ${H} Z`} fill="rgba(255,138,31,0.08)" />
            <path d={caminho(invest, W, H, max)} fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d={caminho(receita, W, H, max)} fill="none" stroke="#ff8a1f" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-px border-t border-hair bg-hair">
          {[
            { canal: "Meta Ads", parte: 62 },
            { canal: "Google Ads", parte: 38 },
          ].map((c) => (
            <div key={c.canal} className="bg-ink-2 px-4 py-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate">{c.canal}</span>
                <span className="mono text-ice">{c.parte}%</span>
              </div>
              <div className="mt-2 h-1 rounded-full bg-white/[0.06]">
                <div className="h-1 rounded-full bg-brand" style={{ width: `${c.parte}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Janela>
    </figure>
  );
}

/* ---------------- Funil de conversão ---------------- */

export function FunilMockup({ className }: { className?: string }) {
  const etapas = [
    { nome: "Impressões", valor: "412.000", w: 100, taxa: null },
    { nome: "Cliques", valor: "9.870", w: 72, taxa: "CTR 2,4%" },
    { nome: "Leads", valor: "1.140", w: 46, taxa: "11,5%" },
    { nome: "Vendas", valor: "212", w: 24, taxa: "18,6%" },
  ];
  return (
    <figure className={className} aria-label="Exemplo ilustrativo de funil de conversão">
      <Janela titulo="Funil de conversão">
        <ol className="flex flex-col gap-4 p-5 lg:p-6">
          {etapas.map((e) => (
            <li key={e.nome}>
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-slate">{e.nome}</span>
                <span className="flex items-baseline gap-3">
                  {e.taxa && <span className="mono text-xs text-slate-2">{e.taxa}</span>}
                  <span className="mono font-semibold text-ice">{e.valor}</span>
                </span>
              </div>
              <div className="mt-2 h-2 rounded-sm bg-white/[0.05]">
                <div className={cn("h-2 rounded-sm", e.nome === "Vendas" ? "bg-brand" : "bg-white/20")} style={{ width: `${e.w}%` }} />
              </div>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-3 border-t border-hair text-center">
          {[
            ["CPL", "R$ 16,10"],
            ["CPA", "R$ 86,80"],
            ["ROAS", "4,9x"],
          ].map(([r, v], i) => (
            <div key={r} className={cn("px-3 py-3.5", i > 0 && "border-l border-hair")}>
              <p className="text-[0.6875rem] tracking-wide text-slate-2 uppercase">{r}</p>
              <p className="mono mt-1 text-sm font-semibold text-ice">{v}</p>
            </div>
          ))}
        </div>
      </Janela>
    </figure>
  );
}

/* ---------------- Mini visuais do ecossistema ---------------- */

export function SiteMini() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-lg border border-hair bg-ink">
      <div className="flex items-center gap-2 border-b border-hair px-3 py-2">
        <span className="flex gap-1">
          <i className="size-1.5 rounded-full bg-white/15" />
          <i className="size-1.5 rounded-full bg-white/15" />
          <i className="size-1.5 rounded-full bg-white/15" />
        </span>
        <span className="h-3.5 flex-1 rounded bg-white/[0.04] px-2 text-[0.5625rem] leading-[0.875rem] text-slate-2">suaempresa.com.br</span>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <i className="h-2 w-10 rounded-sm bg-white/25" />
          <span className="flex gap-2">
            <i className="h-1.5 w-6 rounded-sm bg-white/10" />
            <i className="h-1.5 w-6 rounded-sm bg-white/10" />
            <i className="h-1.5 w-8 rounded-sm bg-brand" />
          </span>
        </div>
        <i className="mt-5 block h-2.5 w-4/5 rounded-sm bg-white/30" />
        <i className="mt-2 block h-2.5 w-3/5 rounded-sm bg-white/30" />
        <i className="mt-3 block h-1.5 w-2/3 rounded-sm bg-white/10" />
        <i className="mt-4 block h-5 w-20 rounded bg-brand" />
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((n) => (
            <i key={n} className="block h-10 rounded border border-hair bg-white/[0.03]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AutomacaoMini() {
  const nos = ["Lead chega do anúncio", "Resposta no WhatsApp", "Registro no CRM", "Vendedor notificado"];
  return (
    <ol aria-hidden="true" className="relative flex flex-col gap-2.5 rounded-lg border border-hair bg-ink p-4">
      <span className="absolute top-7 bottom-7 left-[1.4rem] w-px bg-hair-2" />
      {nos.map((n, i) => (
        <li key={n} className="relative flex items-center gap-3">
          <span
            className={cn(
              "mono relative flex size-5 shrink-0 items-center justify-center rounded border text-[0.625rem] font-semibold",
              i === nos.length - 1 ? "border-brand bg-brand text-white" : "border-hair-2 bg-ink-2 text-slate",
            )}
          >
            {i + 1}
          </span>
          <span className="flex-1 rounded-md border border-hair bg-ink-2 px-3 py-2 text-xs text-body">{n}</span>
          <span className="text-[0.625rem] text-slate-2">{["0s", "+5s", "+6s", "+6s"][i]}</span>
        </li>
      ))}
    </ol>
  );
}

export function MarketingMini() {
  const itens = [
    { nome: "Público e persona", feito: true },
    { nome: "Oferta e proposta de valor", feito: true },
    { nome: "Diferenciais e posicionamento", feito: true },
    { nome: "Canais e calendário", feito: false },
  ];
  return (
    <div aria-hidden="true" className="rounded-lg border border-hair bg-ink p-4">
      <div className="flex items-center justify-between text-[0.6875rem] text-slate-2">
        <span className="tracking-wide uppercase">Plano de marketing</span>
        <span className="mono">3/4</span>
      </div>
      <div className="mt-2 h-1 rounded-full bg-white/[0.06]">
        <div className="h-1 w-3/4 rounded-full bg-brand" />
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {itens.map((i) => (
          <li key={i.nome} className="flex items-center gap-2.5 rounded-md border border-hair bg-ink-2 px-3 py-2 text-xs">
            <span className={cn("flex size-3.5 items-center justify-center rounded-sm border", i.feito ? "border-brand bg-brand" : "border-hair-2")}>
              {i.feito && (
                <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="white" strokeWidth="2">
                  <path d="M2.5 6.2 5 8.5 9.5 3.5" />
                </svg>
              )}
            </span>
            <span className={i.feito ? "text-body" : "text-slate-2"}>{i.nome}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Fluxo de automação (hero) ---------------- */

export function FluxoMockup({ className }: { className?: string }) {
  const etapas = [
    { nome: "Pedido recebido no WhatsApp", detalhe: "Dados lidos e organizados", feito: true },
    { nome: "Cadastro no CRM", detalhe: "Cliente criado ou atualizado", feito: true },
    { nome: "Emissão da nota fiscal", detalhe: "Enviada ao cliente por e-mail", feito: true },
    { nome: "Aviso ao financeiro", detalhe: "Cobrança programada", feito: true },
    { nome: "Relatório da semana", detalhe: "Gerado toda sexta, às 18h", feito: false },
  ];
  return (
    <figure className={className} aria-label="Exemplo ilustrativo de um fluxo automatizado, do pedido ao relatório">
      <Janela titulo="Fluxo · do pedido ao relatório">
        <ol className="relative flex flex-col gap-3 p-5 lg:p-6">
          <span aria-hidden="true" className="absolute top-9 bottom-9 left-[2.15rem] w-px bg-hair-2 lg:left-[2.4rem]" />
          {etapas.map((e, i) => (
            <li key={e.nome} className="relative flex items-center gap-4">
              <span
                aria-hidden="true"
                className={cn(
                  "mono relative flex size-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold",
                  e.feito ? "border-brand bg-brand text-white" : "border-hair-2 bg-ink-2 text-slate",
                )}
              >
                {i + 1}
              </span>
              <div className="flex-1 rounded-lg border border-hair bg-ink px-4 py-3">
                <p className="text-sm font-medium text-ice">{e.nome}</p>
                <p className="mt-0.5 text-xs text-slate">{e.detalhe}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex items-center justify-between gap-3 border-t border-hair px-5 py-3.5 text-xs text-slate">
          <span>Sem digitação em nenhuma etapa</span>
          <span className="flex items-center gap-1.5 text-ok">
            <i aria-hidden="true" className="size-1.5 rounded-full bg-ok" /> Ativo
          </span>
        </div>
      </Janela>
    </figure>
  );
}

export function SistemaMini() {
  const linhas = [
    ["Pedido 0412", "Em separação"],
    ["Pedido 0413", "Aguardando pagamento"],
    ["Pedido 0414", "Entregue"],
  ];
  return (
    <div aria-hidden="true" className="rounded-lg border border-hair bg-ink p-4">
      <div className="flex items-center justify-between text-[0.6875rem] text-slate-2">
        <span className="tracking-wide uppercase">Painel de pedidos</span>
        <span>Exemplo</span>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {linhas.map(([a, b], i) => (
          <li key={a} className="flex items-center justify-between gap-3 rounded-md border border-hair bg-ink-2 px-3 py-2 text-xs">
            <span className="mono text-body">{a}</span>
            <span className={i === 2 ? "text-ok" : "text-slate"}>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
