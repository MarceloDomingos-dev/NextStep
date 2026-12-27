/**
 * Textos e dados das ferramentas gratuitas de diagnóstico.
 * São ferramentas de diagnóstico: mostram uma estimativa e as premissas.
 * Não oferecem solução, plano, preço nem promessa de resultado.
 */

export type FerramentaId = "custo-planilhas" | "processos-manuais" | "retorno-automacao";

export const secaoFerramentas = {
  rotulo: "Ferramentas gratuitas",
  titulo: "Três contas rápidas para enxergar o trabalho manual da sua empresa",
  apoio:
    "Cada ferramenta faz um diagnóstico a partir do que você informa. O cálculo acontece no seu navegador, sem cadastro e sem enviar dados.",
  selo: "1 minuto · sem cadastro",
} as const;

export const ferramentas = [
  {
    id: "custo-planilhas",
    href: "/ferramentas/custo-planilhas/",
    titulo: ["Quanto custam", "suas planilhas"],
    tituloPlano: "Quanto custam suas planilhas",
    descricao:
      "Some as horas que a equipe gasta copiando, colando, conferindo e enviando planilhas e veja o custo estimado por mês.",
    recebe: "Horas por mês e custo estimado do trabalho com planilhas.",
    link: "Calcular o custo",
    seo: "Estime quantas horas por mês e quanto custa o trabalho manual com planilhas na sua empresa.",
  },
  {
    id: "processos-manuais",
    href: "/ferramentas/processos-manuais/",
    titulo: ["Quais processos", "rodam sozinhos"],
    tituloPlano: "Quais processos rodam sozinhos",
    descricao:
      "Marque as tarefas que sua equipe ainda faz à mão, entre dez rotinas comuns de operação, vendas e financeiro.",
    recebe: "Quantas tarefas são candidatas à automação e um roteiro curto de levantamento.",
    link: "Fazer o diagnóstico",
    seo: "Marque as tarefas feitas à mão e veja quantas são candidatas à automação, com um roteiro curto de levantamento.",
  },
  {
    id: "retorno-automacao",
    href: "/ferramentas/retorno-automacao/",
    titulo: ["Em quanto tempo", "a automação se paga"],
    tituloPlano: "Em quanto tempo a automação se paga",
    descricao:
      "Informe as horas economizadas por semana, o custo da hora e o investimento que você considera, e veja a conta feita.",
    recebe: "Economia anual estimada e tempo de retorno para o valor que você informou.",
    link: "Simular o retorno",
    seo: "Simule a economia anual e o tempo de retorno de uma automação, com as premissas à vista.",
  },
] as const;

export const avisoDiagnostico =
  "Esta ferramenta é só um diagnóstico. Ela mostra uma estimativa a partir dos números que você informa e das premissas listadas nesta página. Não é proposta, orçamento nem promessa de resultado.";

export const avisoPrivacidade = "O cálculo acontece neste navegador. Nada do que você digita é enviado a servidor nem guardado.";

/* ---------------- 1. Planilhas ---------------- */

export const planilhas = {
  maxPlanilhas: 10,
  padraoPlanilhas: 3,
  atividades: "copiar, colar, conferir e enviar",
  premissas: [
    "Considera 4,33 semanas por mês (52 semanas por ano dividido por 12).",
    "Usa as horas por semana que você informou, somadas planilha a planilha.",
    "O custo é horas vezes o valor da hora da equipe. Não inclui encargos, erros nem retrabalho, a menos que você os coloque no valor da hora.",
    "Parte desse tempo é decisão e análise, que não se repete igual toda vez. Só um levantamento do processo mostra o que é repetição.",
  ],
  pergunta: "Quanto disso poderia virar automação?",
  perguntaApoio:
    "A conta acima mostra o tamanho do trabalho com planilhas, não o que dá para automatizar. Isso depende de quanto do tempo é repetição de regra fixa e quanto é análise e decisão. Responder exige olhar o processo, planilha por planilha.",
} as const;

/* ---------------- 2. Processos manuais ---------------- */

export const tarefasManuais = [
  { id: "pedido", rotulo: "Lançar pedidos no sistema", dica: "digitar pedido recebido por e-mail, WhatsApp ou planilha" },
  { id: "lead", rotulo: "Responder e distribuir leads", dica: "primeiro contato, triagem e envio ao vendedor" },
  { id: "nota", rotulo: "Emitir notas fiscais", dica: "gerar e enviar a nota de cada venda ou serviço" },
  { id: "relatorio", rotulo: "Gerar relatórios", dica: "juntar dados de várias fontes em um arquivo" },
  { id: "cobranca", rotulo: "Cobrar clientes", dica: "lembrar vencimentos e cobrar atrasos" },
  { id: "estoque", rotulo: "Atualizar estoque e preços", dica: "conferir saldo e replicar mudanças entre sistemas" },
  { id: "agenda", rotulo: "Confirmar agendamentos", dica: "lembrar clientes de horários e reagendar" },
  { id: "cadastro", rotulo: "Cadastrar clientes e fornecedores", dica: "digitar os mesmos dados em mais de um lugar" },
  { id: "conciliacao", rotulo: "Conciliar pagamentos e extratos", dica: "comparar o que entrou com o que foi vendido" },
  { id: "posvenda", rotulo: "Acompanhar o pós-venda", dica: "avisar sobre entrega, pedir avaliação, tratar chamados" },
] as const;

export const processos = {
  premissas: [
    "Cada tarefa marcada conta como uma candidata. Todas têm o mesmo peso, sem considerar frequência ou tempo gasto.",
    "Candidata quer dizer que a tarefa costuma seguir regras repetidas. Não quer dizer que seja viável nem que valha o investimento.",
    "A lista traz dez rotinas comuns. Não cobre processos específicos do seu setor.",
  ],
  roteiro: [
    "Escolha, entre as marcadas, a que consome mais horas por semana na equipe.",
    "Anote quem faz, com que frequência e quanto tempo cada vez, sem arredondar para baixo.",
    "Registre de onde vêm os dados (planilha, e-mail, sistema, WhatsApp) e para onde vão.",
    "Liste os erros e as exceções mais comuns: são eles que mostram onde a regra deixa de ser fixa.",
  ],
  faixas: [
    { max: 0, titulo: "Nenhuma tarefa marcada", texto: "Marque as tarefas que a equipe faz à mão para ver o resultado." },
    { max: 3, titulo: "Poucas tarefas manuais", texto: "A maior parte da rotina parece já resolvida. Vale olhar com atenção as que você marcou." },
    { max: 6, titulo: "Uma parte relevante da rotina é manual", texto: "Há várias tarefas feitas à mão. Um levantamento ajuda a ordenar quais pesam mais." },
    { max: 10, titulo: "Grande parte da rotina é manual", texto: "A maioria das tarefas comuns ainda depende de pessoas. O levantamento mostra por onde começar a olhar." },
  ],
} as const;

/* ---------------- 3. Retorno ---------------- */

export const retorno = {
  premissas: [
    "Considera 52 semanas por ano e as horas economizadas iguais em todas elas.",
    "A economia é horas vezes o custo da hora. Não considera aumento de vendas, redução de erros nem outros ganhos.",
    "O investimento é o valor que você informou. A Next Step não está sugerindo preço nem fazendo orçamento.",
    "Não inclui custo mensal de manutenção, licenças ou ajustes depois de pronto.",
    "O prazo é o investimento dividido pela economia mensal, sem juros nem inflação.",
  ],
  aviso:
    "O resultado depende por completo dos três números que você digitou. Se as horas economizadas forem menores do que o esperado, o prazo aumenta na mesma proporção.",
} as const;
