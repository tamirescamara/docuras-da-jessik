"use client";

import Image from "next/image";

export default function Hero() {
  function scrollToConfig() {
    const el = document.getElementById("configurador");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-pink-600">
            Doceria da Jessik
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-[1.05] tracking-tight text-stone-900 text-balance md:text-5xl lg:text-6xl">
            Monte seu bolo aqui e veja o valor na hora
          </h1>
          <p className="mb-7 max-w-md text-lg text-stone-500 text-pretty">
            Escolha massa, recheio e tamanho. O pedido já vai pronto para o WhatsApp.
          </p>

          <button
            onClick={scrollToConfig}
            className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(199,59,98,0.5)] transition hover:bg-pink-700 active:translate-y-px"
          >
            Começar pedido
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          <p className="mt-5 inline-flex items-center gap-2 text-sm text-stone-500">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            Pedidos com no mínimo 3 dias de antecedência
          </p>
        </div>

        <div className="order-last flex justify-center md:order-none">
          <div className="aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-3xl bg-gradient-to-br from-pink-100 to-pink-200 p-2 shadow-[0_20px_50px_-20px_rgba(159,42,76,0.25)] md:max-w-[380px]">
            <div className="relative h-full w-full overflow-hidden rounded-[18px]">
              <Image
                src="/jessik.jpg"
                alt="Jessik, a confeiteira"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 320px, 380px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
