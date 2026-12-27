import { RetornoAutomacao } from "@/components/ferramentas/retorno-automacao";
import { PageFerramenta, metadataFerramenta } from "@/components/ferramentas/pagina";

export const metadata = metadataFerramenta("retorno-automacao");

export default function Page() {
  return (
    <PageFerramenta id="retorno-automacao" eyebrow="Estimativa de retorno">
      <RetornoAutomacao />
    </PageFerramenta>
  );
}
