import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { cases, numeros, portfolio, site } from "@/content/site";
import { ecossistema, faqAgencia, hero, metodo, resultados, trafego } from "@/content/agencia";
import { AutomacaoMini, DashboardMockup, FunilMockup, MarketingMini, SiteMini } from "@/components/home/mockups";
import { FormContato } from "@/components/home/form-contato";
import { Provas } from "@/components/home/provas";
import { FaqList } from "@/components/site/faq-list";
import { Counter, Reveal } from "@/components/site/motion";
import { WhatsAppLink } from "@/components/site/whatsapp";
import { JsonLd, faqLd } from "@/components/site/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

/** Cabeçalho de seção: rótulo, título e apoio, alinhados à grade. */
function Cabecalho({ rotulo, titulo, apoio, id, className }: { rotulo: string; titulo: string; apoio?: string; id?: string; className?: string }) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-8", className)}>
      <div className="lg:col-span-7">
        <p className="eyebrow">{rotulo}</p>
        <h2 id={id} className="h-section mt-5 text-ice">
          {titulo}
        </h2>
      </div>
      {apoio && <p className="self-end text-lg leading-relaxed text-slate lg:col-span-4 lg:col-start-9">{apoio}</p>}
    </div>
  );
}

const miniVisual = { sites: SiteMini, automacao: AutomacaoMini, marketing: MarketingMini } as const;

export default function Home() {
  const visiveis = numeros.filter((n) => n.visivel);

  return (
    <>
      {/* 1. Hero */}
      <section id="inicio" aria-labelledby="hero-titulo" className="relative overflow-hidden bg-ink-0 pt-28 pb-16 lg:pt-40 lg:pb-24">
        <div aria-hidden="true" className="grid-dark absolute inset-0" />
        <div className="container-ns relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="eyebrow anim-fade-up">{hero.rotulo}</p>
            <h1
              id="hero-titulo"
              className="anim-fade-up mt-6 font-display font-bold tracking-[-0.028em] text-ice [animation-delay:60ms]"
              style={{ fontSize: "clamp(2.3rem, 1.3rem + 3.2vw, 3.8rem)", lineHeight: 1.04 }}
            >
              {hero.titulo}
            </h1>
            <p className="anim-fade-up mt-6 max-w-xl text-lg leading-relaxed text-slate [animation-delay:120ms] lg:text-xl">{hero.subtitulo}</p>
            <div className="anim-fade-up mt-9 flex flex-col gap-3 [animation-delay:180ms] sm:flex-row">
              <WhatsAppLink
                mensagem={site.mensagens.diagnostico}
                className={cn(buttonVariants({ variant: "brand", size: "pill" }), "group")}
                ariaLabel="Agendar diagnóstico: abre o WhatsApp"
              >
                {hero.ctaPrincipal}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </WhatsAppLink>
              <Link href="#metodo" className={buttonVariants({ variant: "outlineLight", size: "pill" })}>
                {hero.ctaSecundario}
              </Link>
            </div>
          </div>
          <div className="anim-fade-up [animation-delay:200ms] lg:col-span-6">
            <DashboardMockup />
          </div>
        </div>

        {visiveis.length > 0 && (
          <div className="container-ns relative mt-16 lg:mt-24">
            <dl className="grid border-t border-hair sm:grid-cols-3">
              {visiveis.map((n, i) => (
                <div key={n.legenda} className={cn("flex flex-col-reverse gap-2 border-b border-hair py-6 sm:border-b-0 sm:py-8", i > 0 && "sm:border-l sm:pl-8")}>
                  <dt className="text-[0.9375rem] text-slate">{n.legenda}</dt>
                  <dd className="mono font-display text-4xl font-bold tracking-[-0.03em] text-ice lg:text-5xl">
                    <Counter valor={n.valor} prefixo={n.prefixo} sufixo={n.sufixo} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {/* 2. Serviço principal: tráfego */}
      <section id="trafego" aria-labelledby="trafego-titulo" className="section border-t border-hair bg-ink">
        <div className="container-ns">
          <Cabecalho id="trafego-titulo" rotulo={trafego.rotulo} titulo={trafego.titulo} apoio={trafego.apoio} />

          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <ul className="grid border-t border-l border-hair sm:grid-cols-2 lg:col-span-7">
              {trafego.frentes.map((f, i) => (
                <Reveal as="li" key={f.titulo} delay={i * 0.05} className="border-r border-b border-hair p-7 lg:p-8">
                  <span className="mono text-xs font-medium text-slate-2">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-ice">{f.titulo}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate">{f.texto}</p>
                </Reveal>
              ))}
            </ul>
            <div className="flex flex-col gap-6 lg:col-span-5">
              <FunilMockup />
              <div className="panel p-6 lg:p-7">
                <h3 className="text-sm font-semibold text-ice">O que você recebe</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {trafego.entregaveis.map((e) => (
                    <li key={e} className="flex items-start gap-3 text-[0.9375rem] text-body">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-light" />
                      {e}
                    </li>
                  ))}
                </ul>
                <WhatsAppLink
                  mensagem={site.mensagens.trafego}
                  className={cn(buttonVariants({ variant: "brand", size: "pillMd" }), "mt-6 w-full")}
                  ariaLabel="Falar com especialista em tráfego: abre o WhatsApp"
                >
                  Falar com especialista
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Ecossistema */}
      <section id="solucoes" aria-labelledby="solucoes-titulo" className="section border-t border-hair bg-ink-2">
        <div className="container-ns">
          <Cabecalho id="solucoes-titulo" rotulo={ecossistema.rotulo} titulo={ecossistema.titulo} apoio={ecossistema.apoio} />
          <ul className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
            {ecossistema.itens.map((s, i) => {
              const Visual = miniVisual[s.id as keyof typeof miniVisual];
              return (
                <Reveal as="li" key={s.id} delay={i * 0.06} className="flex flex-col rounded-[14px] border border-hair bg-ink p-6 lg:p-7">
                  <Visual />
                  <h3 className="mt-7 font-display text-xl font-semibold text-ice">{s.titulo}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate">{s.texto}</p>
                  <ul className="mt-5 flex flex-col gap-2 border-t border-hair pt-5 text-[0.9375rem] text-body">
                    {s.pontos.map((p) => (
                      <li key={p} className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="size-1 bg-brand-light" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppLink
                    mensagem={s.mensagem}
                    className="group mt-auto inline-flex min-h-11 items-center gap-1.5 pt-6 text-[0.9375rem] font-semibold text-ice hover:text-brand-light"
                    ariaLabel={`Conversar sobre ${s.titulo}: abre o WhatsApp`}
                  >
                    Conversar sobre isso
                    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </WhatsAppLink>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. Metodologia */}
      <section id="metodo" aria-labelledby="metodo-titulo" className="section border-t border-hair bg-ink">
        <div className="container-ns">
          <Cabecalho id="metodo-titulo" rotulo={metodo.rotulo} titulo={metodo.titulo} />
          <ol className="mt-14 grid border-t border-hair sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {metodo.passos.map((p, i) => (
              <Reveal
                as="li"
                key={p.titulo}
                delay={i * 0.06}
                className={cn("relative border-b border-hair py-8 sm:pr-8 lg:border-b-0 lg:py-10", i > 0 && "lg:border-l lg:pl-8", i % 2 === 1 && "sm:border-l sm:pl-8")}
              >
                <span aria-hidden="true" className={cn("absolute -top-px left-0 h-px w-12 bg-brand", (i > 0) && "lg:left-8", i % 2 === 1 && "sm:left-8")} />
                <span className="mono text-sm font-medium text-slate-2">Etapa 0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-ice">{p.titulo}</h3>
                <p className="mt-2.5 leading-relaxed text-slate">{p.texto}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Prova social / portfólio */}
      <section id="resultados" aria-labelledby="resultados-titulo" className="section border-t border-hair bg-ink-2">
        <div className="container-ns">
          <Cabecalho id="resultados-titulo" rotulo={resultados.rotulo} titulo={resultados.titulo} apoio={resultados.apoio} />

          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-8">
            <dl className="grid border-t border-hair lg:col-span-7">
              {visiveis.map((n) => (
                <div key={n.legenda} className="flex flex-col gap-1 border-b border-hair py-7 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <dd className="mono order-1 font-display text-5xl font-bold tracking-[-0.03em] text-ice lg:text-6xl">
                    {n.prefixo}
                    {n.valor}
                    {n.sufixo}
                  </dd>
                  <dt className="order-2 text-lg text-slate sm:text-right">{n.legenda}</dt>
                </div>
              ))}
            </dl>
            <div className="lg:col-span-4 lg:col-start-9">
              <Provas />
            </div>
          </div>

          {cases.length > 0 && (
            <div className="mt-20">
              <h3 className="text-sm font-semibold tracking-[0.16em] text-slate uppercase">Campanhas</h3>
              <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {cases.map((c) => (
                  <li key={c.cliente} className="flex flex-col rounded-[14px] border border-hair bg-ink p-7">
                    <p className="text-sm text-slate-2">
                      {c.segmento} · {c.periodo}
                    </p>
                    <p className="mt-2 font-display text-xl font-semibold text-ice">{c.cliente}</p>
                    <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hair bg-hair">
                      {c.metricas.map((m) => (
                        <div key={m.rotulo} className="bg-ink-2 px-4 py-3">
                          <dt className="text-[0.6875rem] tracking-wide text-slate-2 uppercase">{m.rotulo}</dt>
                          <dd className="mono mt-1 text-lg font-semibold text-ice">{m.valor}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-5 text-[0.9375rem] leading-relaxed text-slate">{c.resumo}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {portfolio.length > 0 && (
            <div className="mt-20">
              <h3 className="text-sm font-semibold tracking-[0.16em] text-slate uppercase">Sites desenvolvidos</h3>
              <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {portfolio.map((p) => (
                  <li key={p.nome} className="group overflow-hidden rounded-[14px] border border-hair bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(p.imagem)} alt={`Site ${p.nome}`} loading="lazy" className="aspect-[16/10] w-full border-b border-hair object-cover object-top" />
                    <div className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <p className="font-semibold text-ice">{p.nome}</p>
                        <p className="text-sm text-slate-2">{p.tipo}</p>
                      </div>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir o site ${p.nome}`} className="inline-flex size-10 items-center justify-center rounded-lg border border-hair-2 text-slate hover:text-ice">
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-titulo" className="section border-t border-hair bg-ink">
        <div className="container-ns grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2 id="faq-titulo" className="h-section mt-5 text-ice">
              Antes de conversar
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList itens={faqAgencia} escuro />
          </div>
        </div>
      </section>

      {/* 6. CTA final */}
      <section id="contato" aria-labelledby="contato-titulo" className="section border-t border-hair bg-ink-0">
        <div className="container-ns grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow">Diagnóstico</p>
            <h2 id="contato-titulo" className="h-section mt-5 text-ice">
              Vamos olhar os números da sua empresa.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              Em uma conversa, entendemos onde está o investimento hoje, o que trava as vendas e qual é o próximo passo. Sem compromisso.
            </p>
            <ul className="mt-8 flex flex-col gap-4 border-t border-hair pt-8 text-[0.9375rem]">
              <li>
                <span className="block text-sm text-slate-2">WhatsApp comercial</span>
                <WhatsAppLink mensagem={site.mensagens.diagnostico} className="font-semibold text-ice hover:text-brand-light" ariaLabel={`WhatsApp ${site.contato.telefone}: abre o WhatsApp`}>
                  {site.contato.telefone}
                </WhatsAppLink>
              </li>
              <li>
                <span className="block text-sm text-slate-2">E-mail</span>
                <a href={`mailto:${site.contato.email}`} className="font-semibold [overflow-wrap:anywhere] text-ice hover:text-brand-light">
                  {site.contato.email}
                </a>
              </li>
              <li>
                <span className="block text-sm text-slate-2">Onde estamos</span>
                <span className="font-semibold text-ice">
                  {site.contato.cidade}, {site.contato.uf} · atendimento em todo o Brasil
                </span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <FormContato />
          </div>
        </div>
      </section>
      <JsonLd data={faqLd(faqAgencia)} />
    </>
  );
}
