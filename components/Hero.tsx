'use client';

export default function Hero() {
  function scrollToConfig() {
    const el = document.getElementById('configurador');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section className="bg-[#FFF8F9] px-6 py-14 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        {/* Ícone decorativo */}
        <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
          <svg
            viewBox="0 0 48 48"
            width="38"
            height="38"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 40h32V26H8z" />
            <path d="M10 26c0-4 3-6 6-6h16c3 0 6 2 6 6" />
            <line x1="14" y1="20" x2="14" y2="13" />
            <line x1="24" y1="20" x2="24" y2="10" />
            <line x1="34" y1="20" x2="34" y2="13" />
            <circle cx="14" cy="11" r="2" />
            <circle cx="24" cy="8" r="2" />
            <circle cx="34" cy="11" r="2" />
          </svg>
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-pink-500">
          Confeitaria artesanal
        </p>

        <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-stone-900 md:text-5xl">
          Monte seu bolo aqui e veja o valor na hora
        </h1>

        <p className="mb-8 text-lg text-stone-500">
          Escolha massa, recheio e tamanho.{' '}
          <strong className="font-semibold text-stone-700">O pedido já vai pronto para o WhatsApp.</strong>
        </p>

        <button
          onClick={scrollToConfig}
          className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-8 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(199,59,98,0.5)] transition hover:bg-pink-700 active:translate-y-px"
        >
          Começar pedido
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>

        <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-stone-400">
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          Pedidos com mínimo 3 dias de antecedência
        </p>
        <p className="mt-2 text-sm text-stone-400">
          Pedido simples e rápido, sem complicação
        </p>
      </div>
    </section>
  );
}
