import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/site/whatsapp";
import { Reveal } from "@/components/site/motion";
import { cn } from "@/lib/utils";

/** Bloco de fechamento das páginas internas: título à esquerda, ações à direita. */
export function CtaFinal({
  titulo = "Qual processo da sua empresa ainda roda na mão?",
  mensagem,
  rotuloWhats = "Fale com a gente",
  secundario = { label: "Preencher formulário", href: "/#contato" },
}: {
  titulo?: string;
  mensagem?: string;
  rotuloWhats?: string;
  secundario?: { label: string; href: string } | null;
}) {
  return (
    <section className="border-t border-hair bg-ink-0 py-16 lg:py-24">
      <div className="container-ns">
        <Reveal className="panel p-7 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-14">
          <h2
            className="max-w-[640px] font-display font-bold tracking-[-0.03em] text-ice"
            style={{ fontSize: "clamp(1.75rem, 1.1rem + 2.4vw, 3rem)", lineHeight: 1.08 }}
          >
            {titulo}
          </h2>
          <div className="mt-6 flex shrink-0 flex-col gap-3 lg:mt-0">
            <WhatsAppLink
              mensagem={mensagem}
              className={cn(buttonVariants({ variant: "brand", size: "pill" }), "w-full")}
              ariaLabel={`${rotuloWhats}: abre o WhatsApp`}
            >
              {rotuloWhats}
            </WhatsAppLink>
            {secundario && (
              <Link href={secundario.href} className={cn(buttonVariants({ variant: "outlineLight", size: "pill" }), "w-full")}>
                {secundario.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
