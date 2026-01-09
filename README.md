# EnglishTech — Site Institucional (Starter)

Site institucional moderno (SPA) para empresa de tecnologia no nicho de ensino de inglês.
Inclui: Home, Sobre, Solução, Contato, Chat interno e botão WhatsApp.

## Requisitos
- Node.js 18+ (recomendado 20+)
- pnpm (opcional) ou npm

## Rodar local
```bash
npm install
cp .env.example .env
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Configurações
- WhatsApp: `VITE_WHATSAPP_PHONE` e `VITE_WHATSAPP_TEXT`
- Formulário: `VITE_CONTACT_WEBHOOK` (opcional)

### Webhook para n8n (exemplo)
No n8n: Webhook (POST) → Email/WhatsApp/CRM → Response.
Cole a URL do webhook em `VITE_CONTACT_WEBHOOK`.

## Deploy (opções fáceis)
- **Netlify**: importar repositório, build command `npm run build`, publish dir `dist`
- **Vercel**: funciona bem com Vite também (framework "Vite"), output `dist`
- **Cloudflare Pages**: build `npm run build`, output `dist`

Se você quiser, eu adapto para Next.js, adiciono blog/MDX e integrações (analytics, pixel, CRM).
