/**
 * Contas das ferramentas gratuitas de diagnóstico. Tudo roda no navegador:
 * nenhuma função aqui faz requisição, e nada do que a pessoa digita é guardado.
 */

/** Semanas por mês e por ano usadas nas estimativas. Aparecem como premissa nas telas. */
export const SEMANAS_ANO = 52;
export const SEMANAS_MES = SEMANAS_ANO / 12;

/** Lê um número digitado em português ("1.250,50", "R$ 80", "2,5"). Vazio ou inválido vira null. */
export function lerNumero(texto: string): number | null {
  const limpo = texto.replace(/R\$|\s/g, "");
  if (!limpo) return null;
  // "1.250" e "15.000" são milhares; "2.5" é decimal; com vírgula, os pontos são sempre milhares.
  const milhares = /^\d{1,3}(\.\d{3})+$/.test(limpo);
  const normal = limpo.includes(",") ? limpo.replace(/\./g, "").replace(",", ".") : milhares ? limpo.replace(/\./g, "") : limpo;
  const n = Number(normal);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

export const brl = (v: number) => moeda.format(Math.round(v)).replace(/\u00a0/g, " ");
export const num = (v: number) => decimal.format(v);

/* 1. Quanto custam suas planilhas */

export function custoPlanilhas(horasPorSemana: number[], valorHora: number) {
  const horasSemana = horasPorSemana.reduce((a, b) => a + b, 0);
  const horasMes = horasSemana * SEMANAS_MES;
  const custoMes = horasMes * valorHora;
  return { horasSemana, horasMes, custoMes, custoAno: custoMes * 12 };
}

/* 3. Em quanto tempo a automação se paga */

export function retornoAutomacao(horasSemana: number, valorHora: number, investimento: number) {
  const economiaAno = horasSemana * valorHora * SEMANAS_ANO;
  const economiaMes = economiaAno / 12;
  const meses = economiaMes > 0 && investimento > 0 ? investimento / economiaMes : null;
  return { economiaAno, economiaMes, meses };
}

/** "5 meses", "1 ano e 3 meses", "mais de 10 anos". */
export function descreverPrazo(meses: number): string {
  if (meses > 120) return "mais de 10 anos";
  const total = Math.max(1, Math.ceil(meses));
  if (total < 12) return total === 1 ? "1 mês" : `${total} meses`;
  const anos = Math.floor(total / 12);
  const resto = total % 12;
  const a = anos === 1 ? "1 ano" : `${anos} anos`;
  return resto === 0 ? a : `${a} e ${resto === 1 ? "1 mês" : `${resto} meses`}`;
}
