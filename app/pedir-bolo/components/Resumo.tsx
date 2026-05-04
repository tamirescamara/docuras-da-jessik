"use client";

import {
  Pedido,
  formatBRL,
  isPedidoValido,
  montarLinhasResumo,
  gerarLinkWhatsApp,
} from "../lib/pedido";

interface Props {
  pedido: Pedido;
  total: number;
}

export default function Resumo({ pedido, total }: Props) {
  const linhas = montarLinhasResumo(pedido);
  const valido = isPedidoValido(pedido);
  const link = gerarLinkWhatsApp(pedido, total);

  return (
    <section className="px-4 pb-16 pt-4 md:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl border-[1.5px] border-pink-200 bg-gradient-to-b from-white to-pink-50 p-6 shadow-[0_6px_24px_-8px_rgba(159,42,76,0.12)] md:p-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-pink-600">
            Resumo
          </p>
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-stone-900 md:text-3xl">
            Seu pedido até agora
          </h2>

          {linhas.length === 0 ? (
            <p className="mb-5 italic text-stone-500">
              Comece escolhendo um produto acima.
            </p>
          ) : (
            <>
              <ul className="mb-3 flex flex-col">
                {linhas.map((l, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-1 gap-1 border-b border-pink-100 py-3 text-[15px] last:border-b-0 sm:grid-cols-[130px_1fr] sm:gap-4"
                  >
                    <span className="font-medium text-stone-500">{l.label}</span>
                    <span className="font-semibold text-stone-900 text-pretty">
                      {l.value}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mb-4 text-[12px] text-stone-400">
                Você pode ajustar qualquer item antes de enviar.
              </p>
            </>
          )}

          {valido && (
            <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Seu pedido está pronto para envio
            </p>
          )}

          <div className="mb-3 flex items-center justify-between rounded-2xl border-[1.5px] border-pink-400 bg-pink-50 px-5 py-4 font-semibold text-stone-700 shadow-[0_4px_16px_-6px_rgba(199,59,98,0.18)]">
            <span className="text-base font-bold text-stone-700">Total estimado</span>
            <span className="text-4xl font-extrabold tracking-tight text-pink-600">
              {formatBRL(total)}
            </span>
          </div>

          {pedido.decoracaoEspecial && (
            <p className="mb-3 text-[13px] italic text-stone-500">
              * Decoração especial: valor a combinar no WhatsApp.
            </p>
          )}

          <p className="mb-3 text-center text-[12px] text-stone-400">
            Pedidos com antecedência mínima de 3 dias. Garanta sua data.
          </p>

          <a
            href={valido ? link : undefined}
            target={valido ? "_blank" : undefined}
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!valido) e.preventDefault();
            }}
            aria-disabled={!valido}
            className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[17px] font-semibold transition ${
              valido
                ? "bg-[#25D366] text-white shadow-[0_10px_28px_-10px_rgba(37,211,102,0.55)] hover:bg-[#1FB257]"
                : "cursor-not-allowed bg-stone-300 text-white"
            }`}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.520-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            Enviar pedido pronto no WhatsApp
          </a>

          {!valido && (
            <p className="mt-3 text-center text-[13px] text-stone-500">
              Complete as etapas obrigatórias para enviar.
            </p>
          )}

          <p className="mt-3 text-center text-[12px] text-stone-400">
            Você poderá confirmar todos os detalhes no WhatsApp antes de finalizar.
          </p>
        </div>
      </div>
    </section>
  );
}
