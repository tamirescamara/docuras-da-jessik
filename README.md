# Doceria da Jessik — Next.js / App Router

Código do configurador de pedidos pronto para produção. Estrutura:

```
app/
  pedir-bolo/
    page.tsx              # rota /pedir-bolo
    components/
      Hero.tsx
      Configurador.tsx
      Resumo.tsx
    lib/
      pedido.ts           # tipos, dados, cálculo de preço, formatadores
```

## Como instalar num projeto Next.js

1. Crie o projeto (se ainda não existe):
   ```bash
   npx create-next-app@latest doceria --ts --tailwind --app --eslint
   cd doceria
   ```

2. Copie a pasta `app/pedir-bolo` para a `app/` do seu projeto.

3. (Opcional) Adicione a fonte Plus Jakarta Sans em `app/layout.tsx`:
   ```ts
   import { Plus_Jakarta_Sans } from "next/font/google";
   const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });
   // ...
   <body className={jakarta.className}>{children}</body>
   ```

4. Coloque a foto da confeiteira em `public/jessik.jpg`.

5. Acesse `http://localhost:3000/pedir-bolo`.

## Tailwind config

Funciona com a config padrão do `create-next-app`. Sem plugins extras.

## Notas

- Toda a lógica de preço está isolada em `lib/pedido.ts` (`calcularTotal`).
- A geração da mensagem do WhatsApp também está em `lib/pedido.ts` (`montarMensagemWhatsApp`).
- Validação mínima impede envio antes de preencher campos obrigatórios.
- Data mínima = hoje + 3 dias (regra da doceria).
- Número do WhatsApp: `5562985700709` — alterar em `lib/pedido.ts` (`WHATSAPP_NUMERO`).
