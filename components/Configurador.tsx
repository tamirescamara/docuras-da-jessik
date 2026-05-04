'use client';

import { ReactNode, useMemo, useState } from 'react';
import {
  PRODUTOS,
  MASSAS,
  TAMANHOS_BOLO,
  TAMANHOS_PUDIM,
  RECHEIOS_TRADICIONAIS,
  RECHEIOS_ESPECIAIS,
} from '@/lib/dados';
import {
  Pedido,
  PEDIDO_INICIAL,
  calcularTotal,
  isPedidoValido,
  formatBRL,
  minDate,
  montarLinhasResumo,
  gerarLinkWhatsApp,
} from '@/lib/calcular';

export default function Configurador() {
  const [pedido, setPedido] = useState<Pedido>(PEDIDO_INICIAL);

  function setField<K extends keyof Pedido>(key: K, value: Pedido[K]) {
    setPedido((prev) => {
      const next: Pedido = { ...prev, [key]: value };
      if (key === 'produto' && value !== prev.produto) {
        next.massa = null;
        next.recheio1 = null;
        next.recheio2 = null;
        next.tamanhoBolo = null;
        next.tamanhoPudim = null;
        next.doisRecheios = false;
      }
      if (key === 'doisRecheios' && !value) next.recheio2 = null;
      return next;
    });
  }

  const total = useMemo(() => calcularTotal(pedido), [pedido]);
  const linhas = useMemo(() => montarLinhasResumo(pedido), [pedido]);
  const valido = useMemo(() => isPedidoValido(pedido), [pedido]);
  const link = useMemo(() => gerarLinkWhatsApp(pedido, total), [pedido, total]);

  const isBolo = pedido.produto === 'bolo';
  const isPudim = pedido.produto === 'pudim';

  return (
    <div id="configurador" className="px-4 pb-24 pt-8 md:px-6">
      <div className="mx-auto max-w-2xl space-y-4">

        <p className="pb-1 text-sm font-medium text-stone-500">
          Siga os passos abaixo para montar seu pedido
        </p>

        {/* ETAPA 1 — Produto */}
        <Step n="1" title="O que você quer pedir?">
          <div className="grid grid-cols-2 gap-3">
            {PRODUTOS.map((p) => (
              <OptionCard
                key={p.id}
                selected={pedido.produto === p.id}
                onClick={() => setField('produto', p.id)}
              >
                <span className="font-semibold text-stone-900">{p.nome}</span>
                <span className="text-sm text-stone-500">{p.descricao}</span>
              </OptionCard>
            ))}
          </div>
        </Step>

        {/* BOLO — Massa */}
        {isBolo && (
          <Step n="2" title="Massa">
            <div className="grid grid-cols-2 gap-3">
              {MASSAS.map((m) => (
                <OptionCard
                  key={m}
                  selected={pedido.massa === m}
                  onClick={() => setField('massa', m)}
                >
                  <div
                    className={`mb-2 h-10 w-10 rounded-full border-2 ${
                      m === 'Branca'
                        ? 'border-amber-200 bg-amber-50'
                        : 'border-amber-800 bg-amber-900'
                    }`}
                  />
                  <span className="font-semibold text-stone-900">{m}</span>
                </OptionCard>
              ))}
            </div>
          </Step>
        )}

        {/* BOLO — Recheio */}
        {isBolo && (
          <Step n="3" title="Recheio" hint="Especiais têm adicional de R$10">
            <CatLabel>Tradicionais</CatLabel>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {RECHEIOS_TRADICIONAIS.map((r) => (
                <OptionCard
                  key={r.id}
                  selected={pedido.recheio1 === r.id}
                  onClick={() => setField('recheio1', r.id)}
                >
                  <span className="font-semibold text-stone-900">{r.nome}</span>
                </OptionCard>
              ))}
            </div>
            <CatLabel mt>
              Especiais{' '}
              <span className="ml-1.5 rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-bold text-pink-700">
                +R$10
              </span>
            </CatLabel>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {RECHEIOS_ESPECIAIS.map((r) => (
                <OptionCard
                  key={r.id}
                  selected={pedido.recheio1 === r.id}
                  onClick={() => setField('recheio1', r.id)}
                >
                  <span className="font-semibold text-stone-900">{r.nome}</span>
                  <span className="text-xs text-pink-600">+R$10</span>
                </OptionCard>
              ))}
            </div>
          </Step>
        )}

        {/* BOLO — Tamanho */}
        {isBolo && (
          <Step n="4" title="Tamanho">
            <div className="grid grid-cols-3 gap-3">
              {TAMANHOS_BOLO.map((t) => (
                <OptionCard
                  key={t.id}
                  selected={pedido.tamanhoBolo === t.id}
                  onClick={() => setField('tamanhoBolo', t.id)}
                >
                  <span className="font-semibold text-stone-900">{t.nome}</span>
                  <span className="text-xs text-stone-500">{t.pessoas}</span>
                  <span className="mt-1 font-bold text-pink-600">{formatBRL(t.preco)}</span>
                </OptionCard>
              ))}
            </div>
          </Step>
        )}

        {/* BOLO — Dois recheios */}
        {isBolo && (
          <Step n="5" title="Extras">
            <OptionCard
              selected={pedido.doisRecheios}
              onClick={() => setField('doisRecheios', !pedido.doisRecheios)}
            >
              <span className="font-semibold text-stone-900">Dois recheios</span>
              <span className="text-sm text-stone-500">+R$25</span>
            </OptionCard>

            {pedido.doisRecheios && (
              <div className="mt-5 border-t border-dashed border-pink-200 pt-5">
                <p className="mb-3 text-sm font-semibold text-stone-700">
                  Escolha o segundo recheio
                </p>
                <CatLabel>Tradicionais</CatLabel>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {RECHEIOS_TRADICIONAIS.map((r) => (
                    <OptionCard
                      key={r.id}
                      selected={pedido.recheio2 === r.id}
                      onClick={() => setField('recheio2', r.id)}
                    >
                      <span className="font-semibold text-stone-900">{r.nome}</span>
                    </OptionCard>
                  ))}
                </div>
                <CatLabel mt>
                  Especiais{' '}
                  <span className="ml-1.5 rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-bold text-pink-700">
                    +R$10
                  </span>
                </CatLabel>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {RECHEIOS_ESPECIAIS.map((r) => (
                    <OptionCard
                      key={r.id}
                      selected={pedido.recheio2 === r.id}
                      onClick={() => setField('recheio2', r.id)}
                    >
                      <span className="font-semibold text-stone-900">{r.nome}</span>
                      <span className="text-xs text-pink-600">+R$10</span>
                    </OptionCard>
                  ))}
                </div>
              </div>
            )}
          </Step>
        )}

        {/* BOLO — Data */}
        {isBolo && (
          <Step n="6" title="Data de entrega" hint="Mínimo 3 dias a partir de hoje">
            <input
              type="date"
              value={pedido.data}
              min={minDate(3)}
              onChange={(e) => setField('data', e.target.value)}
              className="w-full rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
            />
          </Step>
        )}

        {/* BOLO — Observações */}
        {isBolo && (
          <Step n="7" title="Observações" hint="Opcional — alergias, cor, tema, etc.">
            <textarea
              rows={3}
              value={pedido.observacoes}
              onChange={(e) => setField('observacoes', e.target.value)}
              placeholder="Ex.: tema unicórnio, sem castanhas, escrever 'Parabéns Maria'..."
              className="w-full resize-y rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
            />
          </Step>
        )}

        {/* PUDIM — Tamanho */}
        {isPudim && (
          <Step n="2" title="Tamanho">
            <div className="grid grid-cols-3 gap-3">
              {TAMANHOS_PUDIM.map((t) => (
                <OptionCard
                  key={t.id}
                  selected={pedido.tamanhoPudim === t.id}
                  onClick={() => setField('tamanhoPudim', t.id)}
                >
                  <span className="font-semibold text-stone-900">{t.nome}</span>
                  <span className="mt-1 font-bold text-pink-600">{formatBRL(t.preco)}</span>
                </OptionCard>
              ))}
            </div>
          </Step>
        )}

        {/* PUDIM — Data */}
        {isPudim && (
          <Step n="3" title="Data de entrega" hint="Mínimo 3 dias a partir de hoje">
            <input
              type="date"
              value={pedido.data}
              min={minDate(3)}
              onChange={(e) => setField('data', e.target.value)}
              className="w-full rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
            />
          </Step>
        )}

        {/* PUDIM — Observações */}
        {isPudim && (
          <Step n="4" title="Observações" hint="Opcional">
            <textarea
              rows={3}
              value={pedido.observacoes}
              onChange={(e) => setField('observacoes', e.target.value)}
              placeholder="Ex.: caramelo extra, sem ovos..."
              className="w-full resize-y rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
            />
          </Step>
        )}

        {/* RESUMO + CTA */}
        {pedido.produto && (
          <div className="rounded-3xl border-[1.5px] border-pink-200 bg-gradient-to-b from-white to-pink-50 p-6 shadow-[0_6px_24px_-8px_rgba(159,42,76,0.12)]">
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-pink-500">
              Seu pedido até agora
            </p>

            {linhas.length > 0 && (
              <ul className="mb-3 mt-3 flex flex-col divide-y divide-pink-100">
                {linhas.map((l, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[120px_1fr] gap-3 py-2.5 text-[14px]"
                  >
                    <span className="font-medium text-stone-500">{l.label}</span>
                    <span className="font-semibold text-stone-900">{l.value}</span>
                  </li>
                ))}
              </ul>
            )}

            {linhas.length > 0 && (
              <p className="mb-4 text-[12px] text-stone-400">
                Você pode ajustar qualquer item antes de enviar.
              </p>
            )}

            {/* Total */}
            {valido && (
              <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Seu pedido está pronto para envio
              </p>
            )}
            <div className="mb-3 flex items-center justify-between rounded-2xl border-[1.5px] border-pink-400 bg-pink-50 px-5 py-4 shadow-[0_4px_16px_-6px_rgba(199,59,98,0.18)]">
              <span className="text-base font-bold text-stone-700">Total estimado</span>
              <span className="text-4xl font-extrabold tracking-tight text-pink-600">
                {formatBRL(total)}
              </span>
            </div>

            <p className="mb-3 text-center text-[12px] text-stone-400">
              Pedidos com antecedência mínima de 3 dias. Garanta sua data.
            </p>

            {/* Botão WhatsApp */}
            <a
              href={valido ? link : undefined}
              target={valido ? '_blank' : undefined}
              rel="noopener noreferrer"
              onClick={(e) => { if (!valido) e.preventDefault(); }}
              aria-disabled={!valido}
              className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[17px] font-semibold transition ${
                valido
                  ? 'bg-[#25D366] text-white shadow-[0_10px_28px_-10px_rgba(37,211,102,0.55)] hover:bg-[#1FB257]'
                  : 'cursor-not-allowed bg-stone-200 text-stone-400'
              }`}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.520-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              Enviar pedido pronto no WhatsApp
            </a>

            {!valido && (
              <p className="mt-3 text-center text-[13px] text-stone-400">
                Complete as etapas obrigatórias para enviar.
              </p>
            )}

            <p className="mt-3 text-center text-[12px] text-stone-400">
              Você poderá confirmar todos os detalhes no WhatsApp antes de finalizar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Subcomponentes ────────────────────────────────────────────────────────────

function Step({
  n,
  title,
  hint,
  children,
}: {
  n: string;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-pink-100 text-[14px] font-bold text-pink-700">
          {n}
        </div>
        <div>
          <h3 className="text-lg font-bold leading-tight text-stone-900">{title}</h3>
          {hint && <p className="mt-0.5 text-sm text-stone-400">{hint}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function OptionCard({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex min-h-[80px] flex-col items-center justify-center gap-1 rounded-2xl border-[1.5px] bg-white p-4 text-center transition active:scale-[0.985] ${
        selected
          ? 'border-pink-500 bg-pink-50 shadow-[0_0_0_3px_rgba(236,72,153,0.12)]'
          : 'border-pink-100 hover:border-pink-300 hover:bg-pink-50/50'
      }`}
    >
      {children}
      {selected && (
        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-pink-600 text-white">
          <svg
            viewBox="0 0 24 24"
            width="11"
            height="11"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      )}
    </button>
  );
}

function CatLabel({ children, mt }: { children: ReactNode; mt?: boolean }) {
  return (
    <div className={`mb-2.5 flex items-center text-[12px] font-bold uppercase tracking-wider text-stone-500 ${mt ? 'mt-4' : ''}`}>
      {children}
    </div>
  );
}
