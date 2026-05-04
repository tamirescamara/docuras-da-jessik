import Hero from '@/components/Hero';
import Configurador from '@/components/Configurador';

export default function PedirBoloPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F9]">
      {/* Header fixo */}
      <header className="sticky top-0 z-30 border-b border-pink-100 bg-[#FFF8F9]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-pink-100 text-pink-600">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19h16v-7H4z" />
                <path d="M6 12V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
                <line x1="12" y1="6" x2="12" y2="3" />
              </svg>
            </div>
            <span className="text-[15px] font-bold text-stone-900">Doçuras da Jessik</span>
          </div>
          <a
            href={`https://wa.me/5577999797288?text=${encodeURIComponent("Olá! Vim pelo site e gostaria de saber mais sobre os bolos 😊")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-pink-200 px-3.5 py-1.5 text-sm font-semibold text-stone-700 transition hover:bg-pink-50"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <Hero />
      <Configurador />

      <footer className="border-t border-pink-100 px-6 py-8 text-center text-xs text-stone-400">
        Doçuras da Jessik · Confeitaria artesanal
      </footer>
    </main>
  );
}
