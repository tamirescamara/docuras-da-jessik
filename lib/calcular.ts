// lib/calcular.ts

import {
  TAMANHOS_BOLO,
  TAMANHOS_PUDIM,
  TODOS_RECHEIOS,
  ADICIONAL_DOIS_RECHEIOS,
  WHATSAPP_NUMERO,
  type ProdutoId,
  type Massa,
  type TamanhoBoloId,
  type TamanhoPudimId,
} from './dados';

export interface Pedido {
  produto: ProdutoId | null;
  massa: Massa | null;
  recheio1: string | null;
  recheio2: string | null;
  tamanhoBolo: TamanhoBoloId | null;
  tamanhoPudim: TamanhoPudimId | null;
  doisRecheios: boolean;
  data: string;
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
  data: '',
  observacoes: '',
};

// ── Cálculo de preço ──────────────────────────────────────────────────────────

export function calcularTotal(p: Pedido): number {
  if (p.produto === 'pudim') {
    const t = TAMANHOS_PUDIM.find((x) => x.id === p.tamanhoPudim);
    return t ? t.preco : 0;
  }

  if (p.produto === 'bolo') {
    const t = TAMANHOS_BOLO.find((x) => x.id === p.tamanhoBolo);
    let total = t ? t.preco : 0;

    if (p.recheio1) {
      const r = TODOS_RECHEIOS.find((x) => x.id === p.recheio1);
      if (r?.especial) total += r.adicional;
    }

    if (p.doisRecheios) {
      total += ADICIONAL_DOIS_RECHEIOS;
      if (p.recheio2) {
        const r = TODOS_RECHEIOS.find((x) => x.id === p.recheio2);
        if (r?.especial) total += r.adicional;
      }
    }

    return total;
  }

  return 0;
}

// ── Validação ─────────────────────────────────────────────────────────────────

export function isPedidoValido(p: Pedido): boolean {
  if (!p.produto) return false;
  if (p.produto === 'pudim') return !!p.tamanhoPudim && !!p.data;
  if (p.produto === 'bolo') {
    if (!p.massa || !p.recheio1 || !p.tamanhoBolo || !p.data) return false;
    if (p.doisRecheios && !p.recheio2) return false;
    return true;
  }
  return false;
}

// ── Formatadores ──────────────────────────────────────────────────────────────

export function formatBRL(n: number): string {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatDataBR(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export function minDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

// ── Linhas de resumo ──────────────────────────────────────────────────────────

export interface LinhaResumo {
  label: string;
  value: string;
}

export function montarLinhasResumo(p: Pedido): LinhaResumo[] {
  const out: LinhaResumo[] = [];
  if (!p.produto) return out;

  if (p.produto === 'bolo') {
    out.push({ label: 'Produto', value: 'Bolo' });
    if (p.massa) out.push({ label: 'Massa', value: p.massa });

    if (p.recheio1) {
      const r = TODOS_RECHEIOS.find((x) => x.id === p.recheio1);
      const nome = r?.nome ?? p.recheio1;
      out.push({ label: 'Recheio', value: nome + (r?.especial ? ' (+R$10)' : '') });
    }

    if (p.doisRecheios && p.recheio2) {
      const r = TODOS_RECHEIOS.find((x) => x.id === p.recheio2);
      const nome = r?.nome ?? p.recheio2;
      out.push({ label: '2º recheio', value: nome + (r?.especial ? ' (+R$10)' : '') });
    }

    if (p.tamanhoBolo) {
      const t = TAMANHOS_BOLO.find((x) => x.id === p.tamanhoBolo);
      if (t) out.push({ label: 'Tamanho', value: `${t.nome} • ${t.pessoas}` });
    }

    if (p.doisRecheios) out.push({ label: 'Extra', value: 'Dois recheios (+R$25)' });
  }

  if (p.produto === 'pudim') {
    out.push({ label: 'Produto', value: 'Pudim' });
    if (p.tamanhoPudim) {
      const t = TAMANHOS_PUDIM.find((x) => x.id === p.tamanhoPudim);
      if (t) out.push({ label: 'Tamanho', value: t.nome });
    }
  }

  if (p.data) out.push({ label: 'Data', value: formatDataBR(p.data) });
  if (p.observacoes?.trim()) out.push({ label: 'Observações', value: p.observacoes.trim() });

  return out;
}

// ── Mensagem WhatsApp ─────────────────────────────────────────────────────────

export function montarMensagemWhatsApp(p: Pedido, total: number): string {
  const L: string[] = ['Olá, Jessik! Quero fazer um pedido:', ''];

  if (p.produto === 'bolo') {
    L.push('Produto: Bolo');
    if (p.massa) L.push(`Massa: ${p.massa}`);

    if (p.recheio1) {
      const r = TODOS_RECHEIOS.find((x) => x.id === p.recheio1);
      L.push(`Recheio: ${r?.nome ?? p.recheio1}`);
    }

    if (p.doisRecheios && p.recheio2) {
      const r = TODOS_RECHEIOS.find((x) => x.id === p.recheio2);
      L.push(`2º recheio: ${r?.nome ?? p.recheio2}`);
    }

    if (p.tamanhoBolo) {
      const t = TAMANHOS_BOLO.find((x) => x.id === p.tamanhoBolo);
      if (t) L.push(`Tamanho: ${t.nome} (${t.pessoas})`);
    }

    if (p.doisRecheios) L.push('Extra: Dois recheios');
  }

  if (p.produto === 'pudim') {
    L.push('Produto: Pudim');
    if (p.tamanhoPudim) {
      const t = TAMANHOS_PUDIM.find((x) => x.id === p.tamanhoPudim);
      if (t) L.push(`Tamanho: ${t.nome}`);
    }
  }

  if (p.data) L.push(`Data de entrega: ${formatDataBR(p.data)}`);
  if (p.observacoes?.trim()) L.push(`Observações: ${p.observacoes.trim()}`);

  L.push('');
  L.push(`Valor estimado: ${formatBRL(total)}`);
  L.push('');
  L.push('Aguardo confirmação. Obrigada!');

  return L.join('\n');
}

export function gerarLinkWhatsApp(p: Pedido, total: number): string {
  const msg = montarMensagemWhatsApp(p, total);
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(msg)}`;
}
