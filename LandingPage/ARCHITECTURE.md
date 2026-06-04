# Architecture — Lambs Clothing Landing Page

## Stack

- **Next.js 14+** com App Router
- **TypeScript** estrito (`strict: true`)
- **Tailwind CSS** + **CVA** (class-variance-authority) para variantes de componente
- Sem CSS Modules

---

## Estrutura de Pastas

```
src/
├── app/                        # Camada de roteamento do Next.js App Router
│   ├── layout.tsx              # Root layout: fontes, metadata, providers
│   └── page.tsx                # Landing page: orquestra seções em ordem
│
├── components/
│   ├── sections/               # Uma pasta por seção da landing page
│   │   ├── Header/
│   │   ├── HeroSection/
│   │   ├── ScrollVideoSection/
│   │   ├── LatestDropsSection/
│   │   ├── Modelo3DSection/
│   │   └── Footer/
│   │
│   ├── ui/                     # Primitivos reutilizáveis sem lógica de negócio
│   │   ├── Button/
│   │   ├── Typography/
│   │   └── NavLink/
│   │
│   ├── 3d/                     # Componentes Three.js / React Three Fiber
│   │   ├── ShirtModel/         # Mesh individual de camiseta (.glb)
│   │   └── Scene/              # Canvas R3F com câmera, luz e controles
│   │
│   └── external/               # Wrappers de bibliotecas terceiras (ReactBits, etc.)
│
├── hooks/                      # Custom hooks reutilizáveis
│   ├── useScrollVideo.ts       # Vincula scroll ao currentTime de um vídeo
│   ├── useScrollReveal.ts      # Detecta entrada no viewport (IntersectionObserver)
│   └── useScrollProgress.ts    # Retorna progresso normalizado (0–1) de scroll
│
├── styles/                     # Tokens de design e config Tailwind
│   ├── tokens.ts               # Cores, tipografia, espaçamentos, breakpoints
│   └── animations.ts           # Keyframes e transições reutilizáveis
│
├── types/                      # Interfaces e tipos TypeScript globais
│   ├── index.ts                # Barrel de re-exports
│   ├── drops.ts                # Tipos dos drops de roupa
│   └── models.ts               # Tipos dos modelos 3D
│
└── lib/                        # Utilitários puros sem dependência de React
    ├── cn.ts                   # clsx + tailwind-merge
    └── formatters.ts           # Moeda, data, slug, truncate

public/
├── models/                     # Arquivos .glb / .gltf exportados do Blender
└── images/
    └── drops/                  # Imagens dos drops (JPG/WebP otimizados)
```

---

## Regras por Pasta

| Pasta | O que vai aqui | O que NÃO vai aqui |
|---|---|---|
| `app/` | Rotas, layouts, loading/error boundaries | Lógica de UI, componentes reutilizáveis |
| `components/sections/` | Um componente por seção da landing page | Primitivos genéricos, lógica de negócio |
| `components/ui/` | Primitivos sem estado de negócio, com variantes CVA | Componentes que conhecem o domínio (drops, modelos) |
| `components/3d/` | Tudo que importa de `@react-three/fiber` ou `three` | Componentes 2D, lógica não-3D |
| `components/external/` | Wrappers que encapsulam libs de terceiros | Lógica própria do projeto |
| `hooks/` | Custom hooks com `use` prefix, retornam estado/refs | Componentes, utilitários puros |
| `styles/` | Tokens exportados como objetos TS, consumidos pelo `tailwind.config` | Classes utilitárias inline (vão direto no JSX) |
| `types/` | Interfaces, types, enums globais | Tipos locais de um único componente (ficam no próprio arquivo) |
| `lib/` | Funções puras sem dependência de React ou Next | Hooks, componentes, side-effects |
| `public/models/` | Somente `.glb` e `.gltf` | Texturas avulsas (usar empacotadas no .glb) |
| `public/images/drops/` | Imagens dos drops em JPG/WebP | SVGs de UI (ficam em `public/icons/`) |

---

## Convenção de Nomenclatura

| Tipo | Convenção | Exemplo |
|---|---|---|
| Componente React | PascalCase, pasta + arquivo homônimo + `index.tsx` de re-export | `Button/Button.tsx` + `Button/index.tsx` |
| Custom hook | camelCase com prefixo `use` | `useScrollVideo.ts` |
| Utilitário / lib | camelCase | `cn.ts`, `formatters.ts` |
| Tipo / Interface | PascalCase, sufixo descritivo | `DropImage`, `SceneConfig` |
| Arquivo de tokens | camelCase | `tokens.ts`, `animations.ts` |
| Assets estáticos | kebab-case | `shirt-model-v1.glb`, `drop-ss25-01.webp` |

---

## Regras Críticas de Implementação

1. **Componentes em `components/3d/` SEMPRE importados via `next/dynamic` com `{ ssr: false }`** — Three.js não roda no servidor.
2. **Nenhum CSS Module** — estilização exclusivamente via classes Tailwind + variantes CVA.
3. **Tipos locais** (usados em apenas um arquivo) ficam no próprio arquivo, não em `src/types/`.
4. **`src/lib/`** não pode importar de `react` — deve ser JavaScript puro.
5. **Seções** em `app/page.tsx` seguem a ordem definida no briefing: Header → Hero → ScrollVideo → LatestDrops → Modelo3D → Footer.
