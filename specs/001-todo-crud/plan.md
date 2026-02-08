# Implementation Plan: Basic Todo List with CRUD Operations

**Branch**: `001-todo-crud` | **Date**: 2026-02-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-todo-crud/spec.md`

## Summary

Implement a basic todo list application with full CRUD (Create, Read, Update, Delete) operations. The system will provide a REST API backend built with FastAPI and a web frontend built with Next.js, allowing users to manage their todo items with persistence in Neon DB (PostgreSQL).

**Core Value**: Enable users to capture, track, and manage tasks through an intuitive web interface with reliable data persistence.

**Technical Approach**: API-first development with separate backend and frontend codebases, following the constitution's separation of concerns principle.

## Technical Context

**Language/Version**: Python 3.11+ (backend), TypeScript 5.0+ (frontend)
**Primary Dependencies**:
- Backend: FastAPI 0.100+, SQLAlchemy 2.0+, Pydantic v2, Alembic
- Frontend: Next.js 14+ (App Router), React 18+, Tailwind CSS
**Storage**: Neon DB (PostgreSQL-compatible, serverless)
**Testing**: pytest + pytest-asyncio (backend), Jest + React Testing Library (frontend)
**Target Platform**: Web application (desktop browsers: Chrome, Firefox, Safari, Edge)
**Project Type**: Web (backend + frontend separation)
**Performance Goals**:
- API response time: <200ms p95 for CRUD operations
- Frontend render: <2 seconds for todo list display
- Support 100+ todos without performance degradation
**Constraints**:
- Single-user application (no authentication in Phase 2)
- Todo titles limited to 500 characters
- Network-dependent (no offline support)
**Scale/Scope**:
- Expected: 10-100 todos per user
- API endpoints: 5 (list, create, get, update, delete)
- Frontend pages: 1 main page
- Database tables: 1 (todos)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ API-First Development
- **Status**: PASS
- **Compliance**: API contracts will be defined in Phase 1 before implementation

### ✅ Type Safety
- **Status**: PASS
- **Backend**: All Python code will use type hints (enforced by mypy)
- **Frontend**: TypeScript strict mode enabled, no .js files in source

### ✅ Code Quality Standards
- **Status**: PASS
- **Backend**: black, flake8, mypy configured
- **Frontend**: ESLint + Prettier configured

### ✅ Separation of Concerns
- **Status**: PASS
- **Structure**: /backend and /frontend directories, REST API communication only

### ✅ Testing Requirements
- **Status**: PASS
- **Backend**: pytest with 80% coverage target
- **Frontend**: Jest + React Testing Library for components

### ✅ Database Management
- **Status**: PASS
- **ORM**: SQLAlchemy 2.0+ for all database operations
- **Migrations**: Alembic for schema management

**Overall Gate Status**: ✅ PASS - All constitution principles satisfied

## Project Structure

### Documentation (this feature)

```text
specs/001-todo-crud/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (in progress)
├── research.md          # Phase 0 output (technical decisions)
├── data-model.md        # Phase 1 output (database schema)
├── quickstart.md        # Phase 1 output (setup guide)
├── contracts/           # Phase 1 output (API specifications)
│   ├── openapi.yaml     # OpenAPI 3.0 specification
│   └── types.ts         # Shared TypeScript types
├── checklists/          # Quality validation
│   └── requirements.md  # Spec validation (completed)
└── tasks.md             # Phase 2 output (NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry
│   ├── api/
│   │   ├── __init__.py
│   │   ├── deps.py          # Dependency injection
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── api.py       # API router aggregation
│   │       └── endpoints/
│   │           ├── __init__.py
│   │           └── todos.py # Todo CRUD endpoints
│   ├── models/
│   │   ├── __init__.py
│   │   └── todo.py          # SQLAlchemy Todo model
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── todo.py          # Pydantic schemas (request/response)
│   ├── services/
│   │   ├── __init__.py
│   │   └── todo.py          # Business logic layer
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py        # Settings management
│   │   └── security.py      # CORS, headers (future: auth)
│   └── db/
│       ├── __init__.py
│       ├── base.py          # SQLAlchemy base
│       ├── session.py       # Database session management
│       └── init_db.py       # Database initialization
├── tests/
│   ├── __init__.py
│   ├── conftest.py          # Pytest fixtures
│   ├── api/
│   │   ├── __init__.py
│   │   └── test_todos.py    # API endpoint tests
│   ├── services/
│   │   ├── __init__.py
│   │   └── test_todo.py     # Service layer tests
│   └── models/
│       ├── __init__.py
│       └── test_todo.py     # Model tests
├── alembic/
│   ├── versions/            # Migration scripts
│   ├── env.py
│   └── script.py.mako
├── alembic.ini
├── requirements.txt         # Production dependencies
├── requirements-dev.txt     # Development dependencies
├── pyproject.toml           # Black, mypy, pytest config
├── .flake8                  # Flake8 configuration
└── README.md

frontend/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page (todo list)
│   ├── globals.css          # Global styles
│   └── components/
│       ├── TodoList.tsx     # Todo list container
│       ├── TodoItem.tsx     # Individual todo item
│       ├── TodoForm.tsx     # Create/edit form
│       └── ui/              # Reusable UI components
│           ├── Button.tsx
│           ├── Input.tsx
│           └── Checkbox.tsx
├── lib/
│   ├── api.ts               # API client functions
│   ├── types.ts             # TypeScript type definitions
│   └── utils.ts             # Utility functions
├── public/
│   └── favicon.ico
├── tests/
│   ├── components/
│   │   ├── TodoList.test.tsx
│   │   ├── TodoItem.test.tsx
│   │   └── TodoForm.test.tsx
│   └── lib/
│       └── api.test.ts
├── package.json
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.js
├── .eslintrc.json           # ESLint configuration
├── .prettierrc              # Prettier configuration
└── README.md
```

**Structure Decision**: Web application structure (Option 2) selected based on constitution requirements. Backend and frontend are completely separate with REST API communication. This enables independent development, testing, and deployment of each layer.

## Complexity Tracking

> **No violations detected** - All constitution principles are satisfied without exceptions.

## Phase 0: Research & Technical Decisions

### Key Technical Decisions

#### 1. Database Schema Design
**Decision**: Single `todos` table with minimal fields
**Rationale**: Simplicity for Phase 2; follows YAGNI principle
**Alternatives Considered**:
- Separate tables for users and todos (rejected: no multi-user support in Phase 2)
- NoSQL document store (rejected: constitution mandates PostgreSQL/Neon DB)

#### 2. API Design Pattern
**Decision**: RESTful API with standard HTTP methods
**Rationale**: Industry standard, well-understood, aligns with FastAPI strengths
**Endpoints**:
- `GET /api/v1/todos` - List all todos
- `POST /api/v1/todos` - Create new todo
- `GET /api/v1/todos/{id}` - Get single todo
- `PUT /api/v1/todos/{id}` - Update todo
- `DELETE /api/v1/todos/{id}` - Delete todo

**Alternatives Considered**:
- GraphQL (rejected: overkill for simple CRUD, adds complexity)
- RPC-style endpoints (rejected: less RESTful, harder to cache)

#### 3. State Management (Frontend)
**Decision**: React useState + useEffect for local state, no global state library
**Rationale**: Simple CRUD operations don't require complex state management
**Alternatives Considered**:
- Zustand (rejected: unnecessary for single-page app with simple state)
- Redux (rejected: too much boilerplate for this scope)
- React Query (future consideration: would improve caching and optimistic updates)

#### 4. Error Handling Strategy
**Decision**:
- Backend: FastAPI HTTPException with standard status codes
- Frontend: Try-catch with user-friendly error messages
**Rationale**: Standard patterns, good user experience
**Error Codes**:
- 400: Bad request (validation errors)
- 404: Todo not found
- 500: Server error

#### 5. Validation Strategy
**Decision**:
- Backend: Pydantic models for request/response validation
- Frontend: HTML5 validation + client-side checks
**Rationale**: Defense in depth, immediate user feedback
**Validation Rules**:
- Title: required, 1-500 characters, non-empty after trim
- Completed: boolean, defaults to false

#### 6. Database Connection Management
**Decision**: SQLAlchemy async engine with connection pooling
**Rationale**: Neon DB supports async, better performance for I/O operations
**Configuration**:
- Pool size: 5-10 connections
- Pool recycle: 3600 seconds
- Echo: False in production, True in development

## Phase 1: Design Artifacts

### Data Model

See [data-model.md](./data-model.md) for complete entity definitions and relationships.

**Summary**:
- **Todo Entity**: id (UUID), title (string), completed (boolean), created_at (timestamp), updated_at (timestamp)

### API Contracts

See [contracts/](./contracts/) directory for complete API specifications.

**Summary**:
- OpenAPI 3.0 specification with all endpoints documented
- Request/response schemas defined
- Error response formats standardized
- Shared TypeScript types for frontend consumption

### Quickstart Guide

See [quickstart.md](./quickstart.md) for setup and development instructions.

**Summary**:
- Environment setup (Python, Node.js, Neon DB)
- Backend setup and running
- Frontend setup and running
- Database migration commands
- Testing commands

## Implementation Strategy

### MVP Delivery (User Story P1)
**Scope**: Create and View Todos
**Deliverables**:
- Backend: POST /todos, GET /todos endpoints
- Frontend: TodoForm, TodoList components
- Database: todos table with basic fields
**Value**: Functional task capture system

### Incremental Enhancements
**P2**: Toggle completion status (PATCH endpoint, checkbox UI)
**P3**: Edit todos (PUT endpoint, edit mode UI)
**P4**: Delete todos (DELETE endpoint, delete button with confirmation)

### Testing Strategy
**Backend**:
- Unit tests: Service layer business logic
- Integration tests: API endpoints with test database
- Coverage target: 80%

**Frontend**:
- Component tests: TodoList, TodoItem, TodoForm
- Integration tests: Full user flows (create → view → edit → delete)
- Coverage target: 70%

## Risk Analysis

### Technical Risks

1. **Database Connection Issues**
   - **Risk**: Neon DB connection failures or timeouts
   - **Mitigation**: Connection pooling, retry logic, health checks
   - **Fallback**: Clear error messages to user

2. **Concurrent Updates**
   - **Risk**: Two users editing same todo (future multi-user scenario)
   - **Mitigation**: Optimistic locking with updated_at timestamp (future)
   - **Current**: Single-user app, not a concern in Phase 2

3. **Performance with Large Lists**
   - **Risk**: Slow rendering with 1000+ todos
   - **Mitigation**: Pagination (future), virtual scrolling (future)
   - **Current**: Spec assumes 10-100 todos, acceptable performance

### Operational Risks

1. **Environment Configuration**
   - **Risk**: Missing environment variables cause startup failures
   - **Mitigation**: .env.example files, validation on startup, clear error messages

2. **Database Migration Failures**
   - **Risk**: Alembic migrations fail in production
   - **Mitigation**: Test migrations in staging, backup before migration, rollback scripts

## Next Steps

1. ✅ Phase 0 Complete: Technical decisions documented
2. 🔄 Phase 1 In Progress: Generate data-model.md, contracts/, quickstart.md
3. ⏳ Phase 2 Pending: Run `/sp.tasks` to generate task breakdown
4. ⏳ Implementation Pending: Run `/sp.implement` to execute tasks

## Post-Design Constitution Re-Check

*Re-evaluating constitution compliance after design phase*

### ✅ API-First Development
- **Status**: PASS
- **Evidence**: API contracts defined before implementation, OpenAPI spec created

### ✅ Type Safety
- **Status**: PASS
- **Evidence**: Pydantic schemas (backend), TypeScript interfaces (frontend), shared types

### ✅ Code Quality Standards
- **Status**: PASS
- **Evidence**: Configuration files planned (pyproject.toml, .eslintrc.json, .prettierrc)

### ✅ Separation of Concerns
- **Status**: PASS
- **Evidence**: Clear /backend and /frontend separation, REST API boundary

### ✅ Testing Requirements
- **Status**: PASS
- **Evidence**: Test directories planned, pytest + Jest configured, coverage targets set

### ✅ Database Management
- **Status**: PASS
- **Evidence**: SQLAlchemy models, Alembic migrations, no raw SQL

**Final Gate Status**: ✅ PASS - Design maintains full constitution compliance
