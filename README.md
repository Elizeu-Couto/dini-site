# Dini Engenharia & Automação — Landing Page

Landing page institucional (single page) em React + Vite + Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev
```

Acesse o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

Os arquivos finais são gerados na pasta `dist/`.

## Estrutura

```
src/
  assets/          # logo e fotos reais dos projetos
  components/      # Header, Hero, WhyUs, Services, Projects, Testimonials, FinalCTA, Footer, WhatsAppButton, Reveal
  hooks/
    useReveal.js   # animação de revelação ao rolar (Intersection Observer)
  constants.js     # link oficial do WhatsApp
  App.jsx
  main.jsx
  index.css
```

## Observações

- Todos os CTAs apontam para `https://wa.me/5511946411317?text=...` (número (11) 94641-1317).
- As animações de parallax (scroll e mouse) são reduzidas/desativadas em telas menores e quando o
  sistema tem `prefers-reduced-motion` ativado.
- O logo (`logo-dini.png`) e as fotos de projetos (`projeto-01.jpg` a `projeto-04.jpg`) são os
  arquivos reais fornecidos pela empresa — não há placeholders nessas seções.
- Favicon e imagem de Open Graph (`public/favicon.ico`, `public/logo-512.png`, etc.) foram gerados
  a partir do logo oficial.
- **Scroll suave (Lenis):** o scroll da página inteira é gerenciado pela biblioteca `lenis`
  (`src/lib/LenisProvider.jsx`), disponibilizada via contexto React. Os links âncora (Header,
  Footer, botão "Ver serviços" do Hero) usam `lenis.scrollTo()` com o offset correto do header
  fixo. Quando `prefers-reduced-motion` está ativo, o Lenis não é inicializado e o site usa o
  scroll nativo do navegador.
- **Seção "Projetos Realizados":** as fotos são exibidas em pares "Antes" (faixa escura) e
  "Depois" (faixa laranja), com leve dessaturação nas fotos "antes" para reforçar o contraste
  visual da transformação.
