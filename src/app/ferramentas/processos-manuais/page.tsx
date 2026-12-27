import { ProcessosManuais } from "@/components/ferramentas/processos-manuais";
import { PageFerramenta, metadataFerramenta } from "@/components/ferramentas/pagina";

export const metadata = metadataFerramenta("processos-manuais");

export default function Page() {
  return (
    <PageFerramenta id="processos-manuais" eyebrow="Diagnóstico em dez tarefas">
      <ProcessosManuais />
    </PageFerramenta>
  );
}
