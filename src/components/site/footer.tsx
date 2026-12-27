import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "@/components/site/picture";
import { WhatsAppLink } from "@/components/site/whatsapp";

const servicos = [
  ["Software sob medida", "/#solucoes"],
  ["Sites e páginas de conversão", "/#solucoes"],
  ["Automação empresarial", "/#solucoes"],
] as const;

const empresa = [
  ["Como trabalhamos", "/#metodo"],
  ["O que resolvemos", "/solucoes/"],
  ["Ferramentas gratuitas", "/ferramentas/"],
  ["Resultados", "/#resultados"],
  ["Sobre", "/#sobre"],
  ["Política de privacidade", "/privacidade/"],
] as const;

function Coluna({ titulo, itens }: { titulo: string; itens: readonly (readonly [string, string])[] }) {
  return (
    <nav aria-label={titulo}>
      <h2 className="text-xs font-semibold tracking-[0.16em] text-slate-2 uppercase">{titulo}</h2>
      <ul className="mt-4 flex flex-col gap-1">
        {itens.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="inline-flex min-h-10 items-center hover:text-ice">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { contato, redes } = site;
  return (
    <footer id="rodape" className="border-t border-hair bg-ink-0 text-slate">
      <div className="container-ns grid gap-12 py-16 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo variante="claro" className="h-9 w-auto" />
          <p className="mt-5 max-w-xs leading-relaxed">
            Software, sites e automação empresarial. {site.slogan}
          </p>
        </div>
        <div className="lg:col-span-2 lg:col-start-6">
          <Coluna titulo="Serviços" itens={servicos} />
        </div>
        <div className="lg:col-span-2">
          <Coluna titulo="Empresa" itens={empresa} />
        </div>
        <div className="lg:col-span-3 lg:col-start-10">
          <h2 className="text-xs font-semibold tracking-[0.16em] text-slate-2 uppercase">Contato</h2>
          <ul className="mt-4 flex flex-col gap-1">
            <li>
              <WhatsAppLink className="inline-flex min-h-10 items-center hover:text-ice" ariaLabel={`WhatsApp ${contato.telefone}: abre o WhatsApp`}>
                WhatsApp {contato.telefone}
              </WhatsAppLink>
            </li>
            <li>
              <a href={`mailto:${contato.email}`} className="inline-flex min-h-10 items-center [overflow-wrap:anywhere] hover:text-ice">
                {contato.email}
              </a>
            </li>
            <li>
              <a href={redes.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center hover:text-ice">
                Instagram {redes.instagram.usuario}
              </a>
            </li>
            {redes.linkedin && (
              <li>
                <a href={redes.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center hover:text-ice">
                  LinkedIn
                </a>
              </li>
            )}
            <li className="flex min-h-10 items-center">
              {contato.cidade}, {contato.uf}
            </li>
          </ul>
        </div>
      </div>
      <div className="container-ns flex flex-col gap-2 border-t border-hair py-6 pb-28 text-sm text-slate-2 sm:flex-row sm:justify-between lg:pb-6">
        <span>
          © {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
        </span>
        {site.cnpj && <span>CNPJ {site.cnpj}</span>}
      </div>
    </footer>
  );
}
