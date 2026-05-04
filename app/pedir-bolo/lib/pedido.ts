// app/pedir-bolo/lib/pedido.ts

export type ProdutoTipo = "bolo" | "pudim" | null;
export type Massa = "Branca" | "Chocolate" | null;
export type TamanhoBoloId = "P" | "M" | "G" | null;
export type TamanhoPudimId = "P" | "M" | "G" | null;

export interface Pedido {
  produto: ProdutoTipo;
  massa: Massa;
  recheio1: string | null;
  recheio2: string | null;
  tamanhoBolo: TamanhoBoloId;
  tamanhoPudim: TamanhoPudimId;
  doisRecheios: boolean;
  decoracaoEspecial: boolean;
  data: string; // YYYY-MM-DD
  observacoes: string;
}

export const PEDIDO_INICIAL: Pedido = {
  produto: null,
  massa: null,
  recheio1: null,
  recheio2: null,
  tamanhoBolo: null,
  tamanhoPudim: null,
  doisRecheios: false,
  decoracaoEspecial: false,
  data: "",
  observacoes: "",
};

export const TAMANHOS_BOLO = [
  { id: "P" as const, nome: "Pequeno", pessoas: "até 10 pessoas", preco: 80 },
  { id: "M" as const, nome: "Médio", pessoas: "até 20 pessoas", preco: 140 },
  { id: "G" as const, nome: "Grande", pessoas: "até 30 pessoas", preco: 175 },
];

export const TAMANHOS_PUDIM = [
  { id: "P" as const, nome: "Pequeno", preco: 30 },
  { id: "M" as const, nome: "Médio", preco: 40 },
  { id: "G" as const, nome: "Grande", preco: 50 },
];

export const RECHEIOS_TRAD = [
  "Brigadeiro",
  "Ninho",
  "Doce de leite",
  "Beijinho",
  "Maracujá",
];

export const RECHEIOS_ESP = [
  "Ninho com morango",
  "Brigadeiro com morango",
  "Doce de leite com morango",
  "Chantilly com morango",
  "Abacaxi com coco",
  "Creme com abacaxi",
];

export const ADICIONAL_ESPECIAL = 10;
export const ADICIONAL_DOIS_RECHEIOS = 25;

export const WHATSAPP_NUMERO = "5577999797288";

// ------- CÁLCULO DE PREÇO -------
export function calcularTotal(p: Pedido): number {
  if (p.produto === "pudim") {
    const t = TAMANHOS_PUDIM.find((x) => x.id === p.tamanhoPudim);
    return t ? t.preco : 0;
  }
  if (p.produto === "bolo") {
    const t = TAMANHOS_BOLO.find((x) => x.id === p.tamanhoBolo);
    let total = t ? t.preco : 0;
    if (p.recheio1 && RECHEIOS_ESP.includes(p.recheio1)) total += ADICIONAL_ESPECIAL;
    if (p.doisRecheios) {
      total += ADICIONAL_DOIS_RECHEIOS;
      if (p.recheio2 && RECHEIOS_ESP.includes(p.recheio2)) total += ADICIONAL_ESPECIAL;
    }
    return total;
  }
  return 0;
}

// ------- VALIDAÇÃO -------
export function isPedidoValido(p: Pedido): boolean {
  if (!p.produto) return false;
  if (p.produto === "pudim") return !!p.tamanhoPudim && !!p.data;
  if (p.produto === "bolo") {
    if (!p.massa || !p.recheio1 || !p.tamanhoBolo || !p.data) return false;
    if (p.doisRecheios && !p.recheio2) return false;
    return true;
  }
  return false;
}

// ------- FORMATADORES -------
export function formatBRL(n: number): string {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatDataBR(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function minDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

// ------- RESUMO -------
export interface LinhaResumo {
  label: string;
  value: string;
}

export function montarLinhasResumo(p: Pedido): LinhaResumo[] {
  const out: LinhaResumo[] = [];
  if (!p.produto) return out;

  if (p.produto === "bolo") {
    out.push({ label: "Produto", value: "Bolo" });
    if (p.massa) out.push({ label: "Massa", value: p.massa });
    if (p.recheio1) {
      const esp = RECHEIOS_ESP.includes(p.recheio1);
      out.push({ label: "Recheio", value: p.recheio1 + (esp ? " (+R$10)" : "") });
    }
    if (p.doisRecheios && p.recheio2) {
      const esp = RECHEIOS_ESP.includes(p.recheio2);
      out.push({ label: "2º recheio", value: p.recheio2 + (esp ? " (+R$10)" : "") });
    }
    if (p.tamanhoBolo) {
      const t = TAMANHOS_BOLO.find((x) => x.id === p.tamanhoBolo)!;
      out.push({ label: "Tamanho", value: `${t.nome} • ${t.pessoas}` });
    }
    if (p.doisRecheios) out.push({ label: "Extra", value: "Dois recheios (+R$25)" });
    if (p.decoracaoEspecial) out.push({ label: "Extra", value: "Decoração especial" });
  }

  if (p.produto === "pudim") {
    out.push({ label: "Produto", value: "Pudim" });
    if (p.tamanhoPudim) {
      const t = TAMANHOS_PUDIM.find((x) => x.id === p.tamanhoPudim)!;
      out.push({ label: "Tamanho", value: t.nome });
    }
  }

  if (p.data) out.push({ label: "Data", value: formatDataBR(p.data) });
  if (p.observacoes && p.observacoes.trim()) {
    out.push({ label: "Observações", value: p.observacoes.trim() });
  }
  return out;
}

// ------- MENSAGEM WHATSAPP -------
export function montarMensagemWhatsApp(p: Pedido, total: number): string {
  const L: string[] = ["Olá! Gostaria de confirmar este pedido:", ""];

  if (p.produto === "bolo") {
    L.push(`Produto: Bolo`);
    if (p.massa) L.push(`Massa: ${p.massa}`);
    if (p.recheio1) L.push(`Recheio: ${p.recheio1}`);
    if (p.doisRecheios && p.recheio2) L.push(`2º recheio: ${p.recheio2}`);
    if (p.tamanhoBolo) {
      const t = TAMANHOS_BOLO.find((x) => x.id === p.tamanhoBolo)!;
      L.push(`Tamanho: ${t.nome} (${t.pessoas})`);
    }
    const extras: string[] = [];
    if (p.doisRecheios) extras.push("Dois recheios");
    if (p.decoracaoEspecial) extras.push("Decoração especial (a combinar)");
    if (extras.length) L.push(`Extras: ${extras.join(", ")}`);
  } else if (p.produto === "pudim") {
    L.push(`Produto: Pudim`);
    if (p.tamanhoPudim) {
      const t = TAMANHOS_PUDIM.find((x) => x.id === p.tamanhoPudim)!;
      L.push(`Tamanho: ${t.nome}`);
    }
  }

  if (p.data) L.push(`Data: ${formatDataBR(p.data)}`);
  if (p.observacoes && p.observacoes.trim()) {
    L.push(`Observações: ${p.observacoes.trim()}`);
  }
  L.push("");
  L.push(`Valor estimado: ${formatBRL(total)}`);
  L.push("");
  L.push("Fico no aguardo 😊");
  return L.join("\n");
}

export function gerarLinkWhatsApp(p: Pedido, total: number): string {
  const msg = montarMensagemWhatsApp(p, total);
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(msg)}`;
}
