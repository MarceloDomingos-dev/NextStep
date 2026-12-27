import { CustoPlanilhas } from "@/components/ferramentas/custo-planilhas";
import { PageFerramenta, metadataFerramenta } from "@/components/ferramentas/pagina";

export const metadata = metadataFerramenta("custo-planilhas");

export default function Page() {
  return (
    <PageFerramenta id="custo-planilhas" eyebrow="Estimativa de tempo e custo">
      <CustoPlanilhas />
    </PageFerramenta>
  );
}
