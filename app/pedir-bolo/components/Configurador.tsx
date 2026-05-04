"use client";

import { ReactNode } from "react";
import {
  Pedido,
  TAMANHOS_BOLO,
  TAMANHOS_PUDIM,
  RECHEIOS_TRAD,
  RECHEIOS_ESP,
  formatBRL,
  minDate,
} from "../lib/pedido";

interface Props {
  pedido: Pedido;
  setField: <K extends keyof Pedido>(key: K, value: Pedido[K]) => void;
}

export default function Configurador({ pedido, setField }: Props) {
  const isBolo = pedido.produto === "bolo";
  const isPudim = pedido.produto === "pudim";

  return (
    <section id="configurador" className="px-4 pb-14 pt-8 md:px-6">
      <div className="mx-auto max-w-2xl">
        <header className="mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-pink-600">
            Configurador
          </p>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">
            Monte seu pedido
          </h2>
          <p className="text-stone-500">
            Siga os passos abaixo para montar seu pedido. O valor atualiza em tempo real.
          </p>
        </header>

        {/* ETAPA 1 — Produto */}
        <Step n="1" title="O que você quer pedir?">
          <div className="grid grid-cols-2 gap-3">
            <OptionCard selected={isBolo} onClick={() => setField("produto", "bolo")}>
              <IconBox tone="pink">
                <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 38h32V26H8z" />
                  <path d="M10 26c0-3 3-5 6-5h16c3 0 6 2 6 5" />
                  <line x1="14" y1="21" x2="14" y2="14" />
                  <line x1="24" y1="21" x2="24" y2="12" />
                  <line x1="34" y1="21" x2="34" y2="14" />
                </svg>
              </IconBox>
              <div className="font-semibold text-stone-900">Bolo</div>
              <div className="text-sm text-stone-500">Personalizado por etapas</div>
            </OptionCard>
            <OptionCard selected={isPudim} onClick={() => setField("produto", "pudim")}>
              <IconBox tone="amber">
                <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 18c0-3 4-5 10-5s10 2 10 5v14c0 3-4 5-10 5s-10-2-10-5z" />
                  <path d="M14 18c0 3 4 5 10 5s10-2 10-5" />
                  <path d="M18 14c0-2 2-4 6-4s6 2 6 4" />
                </svg>
              </IconBox>
              <div className="font-semibold text-stone-900">Pudim</div>
              <div className="text-sm text-stone-500">Tamanho e pronto</div>
            </OptionCard>
          </div>
        </Step>

        {isBolo && (
          <>
            <Step n="2" title="Massa">
              <div className="grid grid-cols-2 gap-3">
                {(["Branca", "Chocolate"] as const).map((m) => (
                  <OptionCard
                    key={m}
                    selected={pedido.massa === m}
                    onClick={() => setField("massa", m)}
                  >
                    <div
                      className={`mb-1.5 h-12 w-12 rounded-full border ${
                        m === "Branca"
                          ? "border-pink-200 bg-gradient-to-br from-amber-50 to-amber-100"
                          : "border-amber-900 bg-gradient-to-br from-amber-800 to-amber-950"
                      }`}
                    />
                    <div className="font-semibold text-stone-900">{m}</div>
                  </OptionCard>
                ))}
              </div>
            </Step>

            <Step n="3" title="Recheio" hint="Especiais têm adicional de R$10">
              <CatLabel>Tradicionais</CatLabel>
              <Grid3>
                {RECHEIOS_TRAD.map((r) => (
                  <OptionCard
                    key={r}
                    selected={pedido.recheio1 === r}
                    onClick={() => setField("recheio1", r)}
                  >
                    <div className="font-semibold text-stone-900">{r}</div>
                  </OptionCard>
                ))}
              </Grid3>
              <CatLabel mt>
                Especiais{" "}
                <span className="ml-1 rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-bold tracking-wider text-pink-700">
                  +R$10
                </span>
              </CatLabel>
              <Grid3>
                {RECHEIOS_ESP.map((r) => (
                  <OptionCard
                    key={r}
                    selected={pedido.recheio1 === r}
                    onClick={() => setField("recheio1", r)}
                  >
                    <div className="font-semibold text-stone-900">{r}</div>
                    <div className="text-sm text-stone-500">+R$10</div>
                  </OptionCard>
                ))}
              </Grid3>
            </Step>

            <Step n="4" title="Tamanho">
              <Grid3>
                {TAMANHOS_BOLO.map((t) => (
                  <OptionCard
                    key={t.id}
                    selected={pedido.tamanhoBolo === t.id}
                    onClick={() => setField("tamanhoBolo", t.id)}
                  >
                    <div className="font-semibold text-stone-900">{t.nome}</div>
                    <div className="text-sm text-stone-500">{t.pessoas}</div>
                    <div className="mt-1 font-bold text-pink-600">{formatBRL(t.preco)}</div>
                  </OptionCard>
                ))}
              </Grid3>
            </Step>

            <Step n="5" title="Extras">
              <div className="grid grid-cols-2 gap-3">
                <OptionCard
                  selected={pedido.doisRecheios}
                  onClick={() => setField("doisRecheios", !pedido.doisRecheios)}
                >
                  <div className="font-semibold text-stone-900">Dois recheios</div>
                  <div className="text-sm text-stone-500">+R$25</div>
                </OptionCard>
                <OptionCard
                  selected={pedido.decoracaoEspecial}
                  onClick={() => setField("decoracaoEspecial", !pedido.decoracaoEspecial)}
                >
                  <div className="font-semibold text-stone-900">Decoração especial</div>
                  <div className="text-sm text-stone-500">Combinar valor</div>
                </OptionCard>
              </div>

              {pedido.doisRecheios && (
                <div className="mt-6 border-t border-dashed border-pink-200 pt-6">
                  <p className="mb-3 text-sm font-semibold text-stone-700">
                    Escolha o segundo recheio
                  </p>
                  <CatLabel>Tradicionais</CatLabel>
                  <Grid3>
                    {RECHEIOS_TRAD.map((r) => (
                      <OptionCard
                        key={r}
                        selected={pedido.recheio2 === r}
                        onClick={() => setField("recheio2", r)}
                      >
                        <div className="font-semibold text-stone-900">{r}</div>
                      </OptionCard>
                    ))}
                  </Grid3>
                  <CatLabel mt>
                    Especiais{" "}
                    <span className="ml-1 rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-bold tracking-wider text-pink-700">
                      +R$10
                    </span>
                  </CatLabel>
                  <Grid3>
                    {RECHEIOS_ESP.map((r) => (
                      <OptionCard
                        key={r}
                        selected={pedido.recheio2 === r}
                        onClick={() => setField("recheio2", r)}
                      >
                        <div className="font-semibold text-stone-900">{r}</div>
                        <div className="text-sm text-stone-500">+R$10</div>
                      </OptionCard>
                    ))}
                  </Grid3>
                </div>
              )}
            </Step>

            <Step n="6" title="Data de entrega" hint="Mínimo 3 dias a partir de hoje">
              <input
                type="date"
                value={pedido.data}
                min={minDate(3)}
                onChange={(e) => setField("data", e.target.value)}
                className="w-full rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
              />
            </Step>

            <Step n="7" title="Observações" hint="Opcional — alergias, cor, tema, etc">
              <textarea
                rows={3}
                value={pedido.observacoes}
                onChange={(e) => setField("observacoes", e.target.value)}
                placeholder="Ex.: tema unicórnio, sem castanhas, escrever 'Parabéns Maria'..."
                className="w-full resize-y rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
              />
            </Step>
          </>
        )}

        {isPudim && (
          <>
            <Step n="2" title="Tamanho">
              <Grid3>
                {TAMANHOS_PUDIM.map((t) => (
                  <OptionCard
                    key={t.id}
                    selected={pedido.tamanhoPudim === t.id}
                    onClick={() => setField("tamanhoPudim", t.id)}
                  >
                    <div className="font-semibold text-stone-900">{t.nome}</div>
                    <div className="mt-1 font-bold text-pink-600">{formatBRL(t.preco)}</div>
                  </OptionCard>
                ))}
              </Grid3>
            </Step>

            <Step n="3" title="Data de entrega" hint="Mínimo 3 dias a partir de hoje">
              <input
                type="date"
                value={pedido.data}
                min={minDate(3)}
                onChange={(e) => setField("data", e.target.value)}
                className="w-full rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
              />
            </Step>

            <Step n="4" title="Observações" hint="Opcional">
              <textarea
                rows={3}
                value={pedido.observacoes}
                onChange={(e) => setField("observacoes", e.target.value)}
                placeholder="Ex.: caramelo extra, sem ovos..."
                className="w-full resize-y rounded-2xl border-[1.5px] border-pink-200 bg-white px-4 py-3.5 text-stone-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15"
              />
            </Step>
          </>
        )}
      </div>
    </section>
  );
}

// ---- Subcomponentes ----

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
    <div className="mb-5 rounded-3xl border border-pink-100 bg-white p-5 shadow-sm md:p-7">
      <div className="mb-5 flex items-start gap-4">
        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-pink-100 text-[15px] font-bold text-pink-700">
          {n}
        </div>
        <div>
          <h3 className="text-xl font-bold leading-tight tracking-tight text-stone-900">
            {title}
          </h3>
          {hint && <p className="mt-1 text-sm text-stone-500">{hint}</p>}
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
      className={`relative flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-2xl border-[1.5px] bg-white p-4 text-center transition active:scale-[0.985] ${
        selected
          ? "border-pink-500 bg-pink-50 shadow-[0_0_0_3px_rgba(226,82,120,0.12)]"
          : "border-pink-100 hover:border-pink-300 hover:bg-pink-50"
      }`}
    >
      {children}
      {selected && (
        <span className="absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full bg-pink-600 text-white">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      )}
    </button>
  );
}

function IconBox({ tone, children }: { tone: "pink" | "amber"; children: ReactNode }) {
  const toneCls =
    tone === "pink"
      ? "bg-pink-100 text-pink-700"
      : "bg-amber-100 text-amber-800";
  return (
    <div className={`mb-1.5 grid h-14 w-14 place-items-center rounded-2xl ${toneCls}`}>
      {children}
    </div>
  );
}

function CatLabel({ children, mt }: { children: ReactNode; mt?: boolean }) {
  return (
    <div
      className={`mb-2.5 flex items-center text-[13px] font-semibold uppercase tracking-wider text-stone-700 ${
        mt ? "mt-5" : ""
      }`}
    >
      {children}
    </div>
  );
}

function Grid3({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>;
}
