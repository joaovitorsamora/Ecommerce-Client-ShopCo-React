# 🛍️ Shop.co

**Shop.co** é uma plataforma de e-commerce desenvolvida com **React** e **TypeScript**, com carrinho de compras, navegação por categoria com paginação, painel de filtros e gerenciamento de estado global via Redux Toolkit.

---

## 🚀 Demonstração

🔗 **Deploy:** https://shop-co-react.onrender.com
🔗 **Repositório:** https://github.com/joaovitorsamora/Ecommerce-Client-ShopCo-React

---

## 🧠 Visão Geral

O Shop.co simula uma loja virtual completa: listagem de produtos, página de detalhe com seleção de tamanho/quantidade e adição ao carrinho, carrinho persistente (drawer lateral + página dedicada) com cálculo de subtotal/desconto/frete, navegação por categoria com paginação responsiva, painel de filtros e formulário de perfil de usuário.

---

## 🧱 Stack

| Categoria | Tecnologias |
|---|---|
| **Frontend** | React 19, TypeScript, React Router DOM v6 |
| **Build** | Create React App (`react-scripts`) |
| **Estado global** | Redux Toolkit (`react-redux`), slices de carrinho e perfil |
| **Dados remotos** | SWR (cache e revalidação) |
| **UI** | Tailwind CSS, shadcn/ui (estilo *new-york*), Radix UI (Slider), Embla Carousel, lucide-react |
| **Testes** | Jest, React Testing Library, camada de mocks dedicada |
| **Qualidade de código** | ESLint, Prettier, checagem de tipos isolada (`tsc --noEmit`) |
| **Deploy** | Render |

---

## ✨ Funcionalidades

- **Listagem dinâmica de produtos** via API, com carrosséis de destaques e depoimentos
- **Página de detalhe do produto**: imagem, preço, seleção de tamanho, seletor de quantidade e adição ao carrinho
- **Carrinho de compras** (Redux Toolkit): drawer lateral (`CartSidePanel`) + página `/cart` completa, com cálculo de subtotal, desconto (20%) e frete, merge automático de quantidade para itens repetidos
- **Navegação por categoria** (`/category/:category`) com **paginação responsiva**, a quantidade de itens por página se ajusta ao breakpoint (mobile/tablet/desktop)
- **Painel de filtros** com slider de faixa de preço (Radix UI), seleção de cor, tamanho e estilo
- **Formulário de perfil de usuário** (nome, e-mail, senha) via `profileSlice`
- **Debounce** aplicado ao recálculo de layout em eventos de `resize`
- **Testes unitários e de componente** cobrindo Header, HeroSection e ProductCard, com camada de mocks isolando dependências

---

## 📊 Evolução do projeto

Comparado à primeira versão funcional do Shop.co:

| Área | Antes | Depois |
|---|---|---|
| Rotas | 2 (`/`, `/product-details-page/:id`, sem exibir o produto de fato) | 4 (`/`, `/product-details/:id` funcional, `/category/:category`, `/cart`) |
| Carrinho | Inexistente | Redux Toolkit, com side panel + página dedicada |
| Filtro de produtos | Inexistente | Painel de filtro com slider de preço, cor, tamanho e estilo |
| Categorias | Inexistente | Página dedicada com paginação responsiva |
| Estado global | Nenhum (apenas SWR local) | Redux Toolkit (`counterSlice`, `profileSlice`) |
| Testes | 3 casos em 3 arquivos, sem isolamento (`ProductCard` sem `it()`) | 18 casos em 14 arquivos, com 8 mocks dedicados |
| Qualidade de código | Sem lint configurado | ESLint + Prettier + checagem de tipos isolada |

---

## 🚀 Rodando localmente

### 1. Clone o repositório
```bash
git clone https://github.com/joaovitorsamora/Ecommerce-Client-ShopCo-React.git
cd Ecommerce-Client-ShopCo-React
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Inicie o servidor de desenvolvimento
```bash
npm start
```

### 4. Rode os testes
```bash
npm test
```

### 5. Verifique tipos e lint (opcional)
```bash
npm run check   # tsc --noEmit
npm run lint
```

---

## 🧪 Testes

O projeto conta com testes de componente (Header, HeroSection, ProductCard) usando Jest e React Testing Library, apoiados por uma pasta `__mocks__/` com 8 mocks dedicados para isolar dependências externas (dados de API, componentes filhos) durante os testes.

