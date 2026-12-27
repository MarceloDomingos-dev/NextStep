/**
 * Textos da home. Posicionamento: fornecedora de software, sites e automação empresarial.
 * Tom: editorial e sóbrio. Nada de "revolucionário", "incrível" ou "o futuro".
 * Números só os oficiais (ver `numeros` em site.ts). Seções sem conteúdo real ficam ocultas.
 */

export const hero = {
  rotulo: "Software, sites e automação empresarial",
  titulo: "Automatizamos os processos mais delicados da sua empresa.",
  subtitulo:
    "Sistemas, sites e automações que tiram o trabalho manual das operações, das vendas e do atendimento, para a sua equipe cuidar do que depende de gente.",
  ctaPrincipal: "Fale com a gente",
  ctaSecundario: "Ver soluções",
};

export const problema = {
  rotulo: "O problema",
  titulo: "A empresa cresce, e o trabalho manual cresce junto.",
  apoio:
    "Quando o processo mora na cabeça de uma pessoa ou numa planilha, cada pedido novo custa mais horas do que deveria.",
  sinais: [
    {
      titulo: "Planilha como sistema",
      texto: "Estoque, pedidos e financeiro em arquivos que só uma pessoa entende e que ninguém consegue auditar.",
    },
    {
      titulo: "Copiar e colar",
      texto: "O mesmo dado digitado no WhatsApp, na planilha e no sistema de notas. Cada cópia é uma chance de erro.",
    },
    {
      titulo: "Gente em tarefa de máquina",
      texto: "Conferir, lançar, cobrar e montar relatório são tarefas que deveriam rodar sozinhas e consomem a semana da equipe.",
    },
  ],
};

export const solucoes = {
  rotulo: "Soluções",
  titulo: "Três frentes, contratadas separadas ou em conjunto.",
  apoio: "Cada projeto parte do processo real da empresa, não de um modelo pronto.",
  itens: [
    {
      id: "software",
      titulo: "Software sob medida",
      texto: "Sistemas internos, painéis e portais desenhados para o jeito como a sua operação funciona.",
      pontos: ["Gestão de pedidos, estoque e serviços", "Painéis e relatórios", "Áreas de cliente e de equipe"],
      mensagem: "Olá! Vim pelo site da Next Step e quero conversar sobre um software sob medida para a minha empresa.",
    },
    {
      id: "sites",
      titulo: "Sites e páginas de conversão",
      texto: "Sites institucionais e páginas de campanha rápidos, claros e ligados ao seu atendimento e ao seu CRM.",
      pontos: ["Site institucional", "Landing pages", "Formulários integrados ao CRM"],
      mensagem: "Olá! Vim pelo site da Next Step e quero um site ou uma página de conversão para a minha empresa.",
    },
    {
      id: "automacao",
      titulo: "Automação empresarial",
      texto: "Fluxos que ligam os sistemas que você já usa e executam sozinhos o que hoje é feito à mão.",
      pontos: ["Integrações entre sistemas", "CRM e atendimento por WhatsApp", "Notas, cobranças e relatórios"],
      mensagem: "Olá! Vim pelo site da Next Step e quero mapear as tarefas manuais da minha empresa para automatizar.",
    },
  ],
};

export const metodo = {
  rotulo: "Como trabalhamos",
  titulo: "Quatro etapas, nessa ordem.",
  passos: [
    { titulo: "Diagnóstico", texto: "Conversamos com quem executa o processo e mapeamos onde o tempo e o dinheiro se perdem." },
    { titulo: "Desenho do fluxo", texto: "Definimos o caminho de cada informação, as regras e o que muda para a equipe." },
    { titulo: "Construção", texto: "Desenvolvemos e integramos, com entregas parciais para você validar durante o projeto." },
    { titulo: "Acompanhamento", texto: "Treinamos a equipe, medimos o uso e ajustamos o que a rotina real pedir." },
  ],
};

export const resultados = {
  rotulo: "Resultados",
  titulo: "Medimos o trabalho em vendas.",
  apoio: "Números acumulados com as empresas que atendemos até aqui.",
};

export const sobre = {
  rotulo: "Sobre a NextStep",
  titulo: "Uma empresa de Belo Horizonte que constrói a parte operacional do seu negócio.",
  paragrafos: [
    "A NextStep nasceu em Belo Horizonte e atende empresas de todo o Brasil, com reuniões online. Desenvolvemos software, sites e automações para pequenas e médias empresas que querem vender e operar com menos esforço manual.",
    "Trabalhamos com poucos projetos por vez, falamos direto com quem decide e entregamos em etapas, para que você veja o processo funcionando antes de o projeto terminar.",
  ],
  fatos: [
    ["Sede", "Belo Horizonte, MG"],
    ["Atendimento", "Empresas de todo o Brasil"],
    ["Formato", "Reuniões online e acompanhamento por WhatsApp"],
  ] as const,
};

export const ctaFinal = {
  rotulo: "Contato",
  titulo: "Qual processo da sua empresa ainda roda na mão?",
  texto:
    "Conte em uma conversa como a operação funciona hoje. Dizemos o que dá para automatizar, por onde começar e o que isso exige da sua equipe.",
};

/** Página /solucoes/: o que a Next Step resolve, em três frentes. Sem números novos. */
export const resolve = {
  rotulo: "O que resolvemos",
  titulo: "O que a Next Step resolve na rotina da sua empresa.",
  subtitulo: "Três frentes, cada uma começando pelo processo real: onde hoje há retrabalho, digitação repetida e informação espalhada.",
  itens: [
    {
      id: "software",
      selo: "Software sob medida",
      titulo: "Pedido, estoque e serviço no mesmo sistema, sem remendo de planilha.",
      linha: "Sistemas internos · Painéis e relatórios",
      link: "Conversar sobre software",
      mensagem: "Olá! Vim pelo site da Next Step e quero conversar sobre um software sob medida para a minha empresa.",
    },
    {
      id: "sites",
      selo: "Sites e páginas de conversão",
      titulo: "Cada visita chega ao seu CRM, sem copiar e colar contato.",
      linha: "Sites institucionais · Landing pages",
      link: "Conversar sobre sites",
      mensagem: "Olá! Vim pelo site da Next Step e quero um site ou uma página de conversão para a minha empresa.",
    },
    {
      id: "automacao",
      selo: "Automação empresarial",
      titulo: "Nota, cobrança e relatório saem sem ninguém digitar duas vezes.",
      linha: "Integrações · WhatsApp · Rotinas",
      link: "Conversar sobre automação",
      mensagem: "Olá! Vim pelo site da Next Step e quero mapear as tarefas manuais da minha empresa para automatizar.",
    },
  ],
} as const;
