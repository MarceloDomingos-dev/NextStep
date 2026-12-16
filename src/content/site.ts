/**
 * Dados gerais da Next Step. Edite aqui contatos, números e integrações.
 * Tudo marcado [EDITAR] é um dado que só a Next Step tem.
 */

export const site = {
  nome: "Next Step",
  slogan: "Sua jornada começa aqui.",
  descricao:
    "Gestão de tráfego pago e performance para empresas que querem vender com previsibilidade. Meta Ads, Google Ads, sites de alta conversão, automação comercial e marketing estratégico. Belo Horizonte, atendimento em todo o Brasil.",

  /**
   * [EDITAR: domínio próprio]
   * Endereço público do site, sem barra no final. É o ÚNICO lugar onde o domínio aparece:
   * canônico, sitemap.xml, robots.txt, Open Graph/Twitter, JSON-LD e imagem de compartilhamento leem daqui.
   * O caminho depois do domínio (/NextStep) vira o prefixo das páginas no build (next.config.ts).
   * Quando comprar o domínio, troque por "https://seudominio.com.br" (passo a passo em DOMINIO.md).
   */
  siteUrl: "https://nextstepb2b.com.br",

  contato: {
    /** Só números: 55 + DDD + número. Usado por whatsappLink(). */
    whatsapp: "5531998209953",
    telefone: "(31) 99820-9953",
    email: "stepnext.soluctions@gmail.com",
    cidade: "Belo Horizonte",
    uf: "MG",
    atendimento: "Empresas de todo o Brasil",
  },

  redes: {
    instagram: { url: "https://www.instagram.com/nextstepofc/", usuario: "@nextstepofc" },
    /** Vazio = não aparece. [EDITAR] */
    linkedin: "",
  },

  /** [EDITAR] Preencha o CNPJ. Vazio = não aparece no rodapé. */
  cnpj: "",

  /** Integrações. Vazias = desligadas. Configure por variáveis de ambiente no workflow. */
  integracoes: {
    leadWebhookUrl: process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL ?? "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  },

  /** Mensagens padrão do WhatsApp. */
  mensagens: {
    geral: "Olá! Vim pelo site da Next Step e quero conversar sobre a minha empresa.",
    inCompany: "Olá! Vim pelo site e quero um treinamento in company para minha equipe.",
    marketing: "Olá! Vim pelo site e quero um diagnóstico de marketing para a minha empresa.",
    automacao: "Olá! Vim pelo site e quero mapear as tarefas manuais da minha empresa para automatizar.",
    sites: "Olá! Vim pelo site e quero um site (ou portfólio) novo para a minha empresa.",
    especialista: "Olá! Vim pelo site da Next Step e quero falar com um especialista sobre a minha empresa.",
    diagnostico: "Olá! Vim pelo site da Next Step e quero agendar um diagnóstico de tráfego pago para a minha empresa.",
    trafego: "Olá! Vim pelo site e quero entender como funciona a gestão de tráfego pago da Next Step.",
  },
} as const;

/**
 * Faixa de autoridade da home. `visivel: false` esconde o item.
 * Só entram números confirmados pela Next Step.
 */
export const numeros = [
  { valor: 70, prefixo: "+", sufixo: "", legenda: "empresas que já ajudamos a crescer", visivel: true },
  { valor: 100, prefixo: "+", sufixo: " mil", legenda: "vendas feitas no digital", visivel: true },
  { valor: 1, prefixo: "+R$ ", sufixo: " mi", legenda: "em vendas geradas para clientes", visivel: true },
] as const;

/**
 * [EDITAR] Logos de clientes e parceiros (arquivos em public/imagens).
 * Lista vazia = a faixa de logos não aparece. Só coloque logos com autorização do cliente.
 * Exemplo: { nome: "Empresa X", src: "/imagens/cliente-empresa-x.png" }
 */
export const clientes: { nome: string; src: string }[] = [];

/**
 * [EDITAR] Depoimentos reais de clientes e alunos.
 * Lista vazia = os cards de depoimento não aparecem (a seção mostra só as provas reais).
 * Exemplo: { texto: "...", nome: "Fulana", cargo: "Sócia", empresa: "Empresa X", tipo: "Cliente" }
 */
export const depoimentos: { texto: string; nome: string; cargo: string; empresa: string; tipo: "Cliente" | "Aluno" }[] = [];

/** Provas reais (fotos em public/imagens). Para adicionar uma foto, inclua um bloco aqui. */
export const provas = [
  {
    src: "/imagens/prova-1m-vendas",
    largura: 900,
    altura: 1600,
    alt: "Placa de R$ 1 milhão em vendas recebida pela Next Step",
    legenda: "R$ 1 milhão em vendas",
  },
] as const;

/**
 * [EDITAR] Cases de campanhas (resultados reais, com autorização do cliente).
 * Lista vazia = os cards não aparecem. Use só números que o cliente aprovou.
 * Exemplo:
 * { cliente: "Loja X", segmento: "E-commerce de moda", periodo: "90 dias",
 *   metricas: [{ rotulo: "ROAS", valor: "6,2x" }, { rotulo: "CPA", valor: "R$ 18" }],
 *   resumo: "Reestruturação das campanhas de Meta Ads e catálogo." }
 */
export const cases: {
  cliente: string;
  segmento: string;
  periodo: string;
  metricas: { rotulo: string; valor: string }[];
  resumo: string;
}[] = [];

/**
 * [EDITAR] Sites e portfólios desenvolvidos pela Next Step.
 * Lista vazia = os cards não aparecem. A imagem vai em public/imagens (print 1600x1000 de preferência).
 * Exemplo: { nome: "Empresa X", tipo: "Site institucional", url: "https://empresax.com.br", imagem: "/imagens/site-empresa-x.jpg" }
 */
export const portfolio: { nome: string; tipo: string; url?: string; imagem: string }[] = [];

export const navegacao = [
  { label: "Tráfego pago", href: "/#trafego", secao: "trafego" },
  { label: "Soluções", href: "/#solucoes", secao: "solucoes" },
  { label: "Método", href: "/#metodo", secao: "metodo" },
  { label: "Resultados", href: "/#resultados", secao: "resultados" },
  { label: "Contato", href: "/#contato", secao: "contato" },
] as const;
