# BarberPro - Frontend

Sistema de gestão para barbearias desenvolvido com React, TypeScript e TailwindCSS.

## Tecnologias

- React 18.3.1
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router DOM 6.26.2
- TanStack Query 5.59.20
- Zustand 5.0.1
- React Hook Form 7.53.1
- Zod 3.23.8

## Estrutura do Projeto

```
src/
├── app/                    # Configuração da aplicação
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Componente raiz
│   ├── router.tsx         # Configuração de rotas
│   └── providers.tsx      # Providers globais
├── core/                   # Componentes e lógica compartilhada
│   ├── components/        # Componentes UI genéricos
│   ├── contexts/          # Contextos globais
│   └── lib/               # Configurações de bibliotecas
├── domain/                 # Domínios de negócio (a serem implementados)
├── pages/                  # Páginas da aplicação
│   ├── layouts/           # Layouts compartilhados
│   ├── Home/              # Página inicial
│   ├── Login/             # Página de login
│   ├── Dashboard/         # Dashboard principal
│   └── NotFound/          # Página 404
└── assets/                 # Recursos estáticos
    └── styles/            # Estilos globais
```

## Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env

# Iniciar servidor de desenvolvimento
npm run dev
```

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Preview do build de produção
- `npm run lint` - Executa linting do código

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3000
VITE_API_VERSION=v1
VITE_API_TIMEOUT=30000
```

## Funcionalidades Implementadas

### Base da Aplicação
- ✅ Configuração do Vite com React e TypeScript
- ✅ Configuração do TailwindCSS
- ✅ Sistema de roteamento com React Router
- ✅ Layouts compartilhados (Root, Auth, Dashboard)
- ✅ Componentes UI básicos (Button, Input, LoadingSpinner, ErrorMessage)
- ✅ Context de autenticação
- ✅ Configuração de clientes HTTP (público e autenticado)
- ✅ Integração com TanStack Query

### Páginas
- ✅ Home - Página inicial pública
- ✅ Login - Autenticação de usuários
- ✅ Dashboard - Painel administrativo
- ✅ NotFound - Página 404

## Próximos Passos

As seguintes funcionalidades serão implementadas:

1. **Agendamento de Horários** - Sistema de agendamento com calendário
2. **Cadastro de Clientes** - Gerenciamento de clientes
3. **Gestão de Serviços** - Catálogo de serviços
4. **Controle de Pagamentos** - Registro de pagamentos
5. **Gestão de Profissionais** - Cadastro de barbeiros
6. **Relatórios Gerenciais** - Análises e métricas
7. **Controle de Estoque** - Gerenciamento de produtos
8. **Fidelização de Clientes** - Sistema de pontos
9. **Dashboard Administrativo** - Indicadores de desempenho

## Arquitetura

O projeto segue uma arquitetura modular baseada em domínios:

- **Domain-Driven Design**: Cada funcionalidade é organizada em domínios
- **Separation of Concerns**: Separação clara entre UI, lógica e dados
- **Type Safety**: TypeScript em todo o código
- **Component Composition**: Componentes reutilizáveis e compostos
- **State Management**: Zustand para estado global, TanStack Query para servidor

## Padrões de Código

- Componentes funcionais com hooks
- TypeScript strict mode
- Props tipadas com interfaces
- Documentação JSDoc
- Naming conventions consistentes
- Estrutura de pastas padronizada

## Contribuição

Este é um projeto base. Para adicionar novas funcionalidades:

1. Crie domínios em `src/domain/[nomeDoDominio]`
2. Adicione páginas em `src/pages/[NomeDaPagina]`
3. Configure rotas em `src/app/router.tsx`
4. Mantenha a estrutura e padrões existentes

## Licença

Projeto privado - Todos os direitos reservados