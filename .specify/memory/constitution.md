# Todo Web App Constitution - Phase 2

## Core Principles

### I. API-First Development
All features must be designed with a clear API contract before implementation. Backend endpoints are defined first, then frontend consumes them. API contracts must be documented and versioned.

### II. Type Safety
- **Backend**: All Python code must use type hints for function signatures and return types
- **Frontend**: TypeScript must be used exclusively; no JavaScript files allowed in source code
- Type definitions must be shared between frontend and backend where applicable

### III. Code Quality Standards (NON-NEGOTIABLE)
- **Backend**: All Python code must strictly follow PEP8 style guidelines
  - Use `black` for formatting (line length: 88 characters)
  - Use `flake8` for linting
  - Use `mypy` for type checking
- **Frontend**: All TypeScript code must follow consistent style
  - Use ESLint with TypeScript rules
  - Use Prettier for formatting
  - Strict TypeScript mode enabled

### IV. Separation of Concerns
- Backend and frontend are completely separate codebases in `/backend` and `/frontend` directories
- No mixing of backend and frontend code
- Communication only through REST API endpoints
- Shared types/schemas maintained separately and imported as needed

### V. Testing Requirements
- **Backend**: Minimum 80% code coverage with pytest
  - Unit tests for all business logic
  - Integration tests for API endpoints
  - Database tests using test database
- **Frontend**: Component tests with React Testing Library
  - Unit tests for utilities and hooks
  - Integration tests for key user flows

### VI. Database Management
- All database interactions through SQLAlchemy ORM
- Migrations managed with Alembic
- No raw SQL queries except for complex optimizations (must be documented)
- Database schema changes require migration scripts

## Technology Stack

### Backend
- **Framework**: FastAPI 0.100+
- **Language**: Python 3.11+
- **Database**: Neon DB (PostgreSQL-compatible)
- **ORM**: SQLAlchemy 2.0+
- **Migrations**: Alembic
- **Testing**: pytest, pytest-asyncio
- **Validation**: Pydantic v2

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5.0+
- **Styling**: Tailwind CSS
- **State Management**: React Context / Zustand (as needed)
- **HTTP Client**: fetch API / axios
- **Testing**: Jest, React Testing Library

### Database
- **Provider**: Neon DB (Serverless PostgreSQL)
- **Connection**: asyncpg for async operations
- **Pooling**: Built-in Neon connection pooling

## Project Structure

```
/backend
  /app
    /api          # API route handlers
    /models       # SQLAlchemy models
    /schemas      # Pydantic schemas
    /services     # Business logic
    /core         # Config, dependencies
    /db           # Database connection
  /tests          # Backend tests
  /alembic        # Database migrations
  main.py         # FastAPI application entry
  requirements.txt

/frontend
  /app            # Next.js app directory
    /components   # React components
    /lib          # Utilities and helpers
    /types        # TypeScript type definitions
  /public         # Static assets
  /tests          # Frontend tests
  package.json
  tsconfig.json
  next.config.js
```

## Coding Standards

### Backend (Python/FastAPI)
1. **PEP8 Compliance**: All code must pass `flake8` and `black` checks
2. **Type Hints**: Required for all function signatures
3. **Docstrings**: Required for all public functions (Google style)
4. **Async/Await**: Use async endpoints for I/O operations
5. **Error Handling**: Use FastAPI HTTPException with appropriate status codes
6. **Validation**: Use Pydantic models for request/response validation

### Frontend (TypeScript/Next.js)
1. **TypeScript Strict Mode**: Enabled in tsconfig.json
2. **No `any` Types**: Explicit types required; `unknown` preferred over `any`
3. **Component Structure**: Functional components with TypeScript interfaces for props
4. **File Naming**: kebab-case for files, PascalCase for components
5. **Import Order**: External → Internal → Relative (enforced by ESLint)
6. **Error Handling**: Proper error boundaries and user-friendly error messages

## Development Workflow

### Feature Development
1. Create feature specification using `/sp.specify`
2. Generate technical plan using `/sp.plan`
3. Break down into tasks using `/sp.tasks`
4. Implement using `/sp.implement`
5. All changes must pass linting and tests before commit

### Code Review Requirements
- All code must pass automated checks (linting, type checking, tests)
- Backend changes require API documentation updates
- Frontend changes require component documentation
- Database changes require migration scripts

### Quality Gates
- **Pre-commit**: Linting and formatting checks
- **Pre-push**: All tests must pass
- **PR Merge**: Code review approval + CI/CD pipeline success

## Governance

### Constitution Authority
This constitution supersedes all other development practices. Any deviation must be documented with justification and approved.

### Amendment Process
1. Propose amendment with rationale
2. Document impact analysis
3. Update constitution version
4. Communicate changes to all developers

### Compliance
- All pull requests must verify compliance with this constitution
- Complexity and technical debt must be justified
- Regular audits to ensure adherence

**Version**: 1.0.0 | **Ratified**: 2026-02-08 | **Last Amended**: 2026-02-08
