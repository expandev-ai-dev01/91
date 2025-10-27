# BarberPro Backend API

Backend REST API for BarberPro - Barbershop Management System

## Description

Sistema de gestão para barbearias, com funcionalidades de agendamento de horários, controle de clientes, serviços, pagamentos e relatórios, visando facilitar a rotina do barbeiro e melhorar a experiência do cliente.

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Architecture**: REST API

## Features

- Agendamento de Horários
- Cadastro de Clientes
- Gestão de Serviços
- Controle de Pagamentos
- Gestão de Profissionais
- Relatórios Gerenciais
- Controle de Estoque
- Fidelização de Clientes
- Dashboard Administrativo

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
```

### Development

```bash
# Run in development mode with hot reload
npm run dev
```

### Build

```bash
# Build for production
npm run build
```

### Production

```bash
# Start production server
npm start
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Linting

```bash
# Check code style
npm run lint

# Fix code style issues
npm run lint:fix
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://api.yourdomain.com/api/v1`

### Health Check

```
GET /health
```

Returns server health status.

## Project Structure

```
src/
├── api/                    # API controllers
│   └── v1/                 # API version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   ├── v1/                 # Version 1 routes
│   └── index.ts            # Main router
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
├── tests/                  # Global test utilities
└── server.ts               # Application entry point
```

## Environment Variables

See `.env.example` for all available configuration options.

## License

MIT
