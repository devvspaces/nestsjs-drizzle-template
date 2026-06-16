# EwaBE - NestJS Backend

Professional NestJS backend with PostgreSQL, Redis, BullMQ, Email/SMS support, and comprehensive tooling.

## Prerequisites

- Node.js 20+
- Docker & Docker Compose
- pnpm or yarn

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your credentials.

### 3. Start Infrastructure (Development)

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### 4. Run Migrations

```bash
pnpm run migration:generate
pnpm run migration:migrate
```

### 5. Start Development Server

```bash
pnpm run start:dev
```

Access:
- API: http://localhost:3000
- Swagger Docs: http://localhost:3000/api/docs
- Health Check: http://localhost:3000/v1/health

## Production Deployment

### Build & Run with Docker

```bash
docker-compose up -d
```

This will:
- Start PostgreSQL and Redis
- Build the application
- Run migrations automatically
- Start the production server

### Build Locally

```bash
pnpm run build
pnpm run start:prod
```

## Available Commands

### Development

```bash
pnpm run start:dev      # Start dev server with watch mode
pnpm run start:debug    # Start with debugger
pnpm run format         # Format code with prettier
pnpm run lint           # Lint and fix code
```

### Database

```bash
pnpm run migration:generate  # Generate migration from schema
pnpm run migration:migrate   # Run pending migrations
pnpm run db:studio          # Open Drizzle Studio
```

### CLI Commands

```bash
pnpm run cli example -- --name "Your Name"
```

### Testing

```bash
pnpm run test           # Run unit tests
pnpm run test:watch     # Run tests in watch mode
pnpm run test:cov       # Run tests with coverage
pnpm run test:e2e       # Run e2e tests
```

## Project Structure

```
src/
├── config/           # Environment configuration & validation
├── database/         # Drizzle ORM setup & migrations
├── email/            # Email module (SMTP/SendGrid)
├── sms/             # SMS module (Twilio)
├── queue/           # BullMQ queues & processors
├── security/        # Hash service (Argon2)
├── logging/         # Pino logger setup
├── commands/        # CLI commands
└── modules/         # Application modules
    └── health/      # Health check endpoint
```

## Features

- **Database**: PostgreSQL with Drizzle ORM
- **Queue**: BullMQ with Redis
- **Email**: SMTP & SendGrid (switchable via env)
- **SMS**: Twilio integration
- **Security**: Helmet, CORS, Argon2 hashing
- **Logging**: Structured logging with Pino
- **Validation**: Class-validator with DTO validation
- **Documentation**: Swagger/OpenAPI
- **Versioning**: URI versioning (/v1/...)
- **CLI**: nest-commander for custom commands
- **Docker**: Production-ready multi-stage build

## Environment Variables

See `.env.example` for all required variables.

## API Versioning

All endpoints are versioned via URI: `/v1/endpoint`

## License

MIT
