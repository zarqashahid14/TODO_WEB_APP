# Quickstart Guide: Todo CRUD Application

**Feature**: 001-todo-crud | **Date**: 2026-02-08

## Overview

This guide provides step-by-step instructions for setting up and running the Todo CRUD application locally. The application consists of a FastAPI backend and a Next.js frontend.

## Prerequisites

### Required Software

- **Python**: 3.11 or higher
- **Node.js**: 18.x or higher
- **npm** or **pnpm**: Latest version
- **Git**: For version control
- **PostgreSQL Client** (optional): For direct database access

### Neon DB Account

1. Sign up for a free account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string (format: `postgresql://user:password@host/database`)

## Project Setup

### 1. Clone and Navigate

```bash
# Navigate to the project root
cd todo-web-app

# Verify you're on the correct branch
git branch
# Should show: * 001-todo-crud
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
cd backend

# Create a virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
pip install -r requirements-dev.txt
```

#### Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
# backend/.env
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
ENVIRONMENT=development
DEBUG=true
CORS_ORIGINS=["http://localhost:3000"]
```

**Important**: Replace the `DATABASE_URL` with your actual Neon DB connection string.

#### Initialize Database

```bash
# Run database migrations
alembic upgrade head

# Verify migration success
alembic current
```

#### Run Backend Server

```bash
# Start the FastAPI development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at:
- **API**: http://localhost:8000
- **API Docs (Swagger)**: http://localhost:8000/docs
- **API Docs (ReDoc)**: http://localhost:8000/redoc

### 3. Frontend Setup

Open a new terminal window/tab:

```bash
cd frontend

# Install dependencies
npm install
# or with pnpm:
pnpm install
```

#### Configure Environment Variables

Create a `.env.local` file in the `frontend/` directory:

```bash
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Run Frontend Development Server

```bash
# Start the Next.js development server
npm run dev
# or with pnpm:
pnpm dev
```

The frontend will be available at:
- **Application**: http://localhost:3000

## Development Workflow

### Running Tests

#### Backend Tests

```bash
cd backend

# Run all tests
pytest

# Run with coverage report
pytest --cov=app --cov-report=html

# Run specific test file
pytest tests/api/test_todos.py

# Run specific test
pytest tests/api/test_todos.py::test_create_todo

# Run tests in watch mode (requires pytest-watch)
ptw
```

Coverage report will be generated in `backend/htmlcov/index.html`

#### Frontend Tests

```bash
cd frontend

# Run all tests
npm test
# or
pnpm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- TodoList.test.tsx
```

### Code Quality Checks

#### Backend Linting and Formatting

```bash
cd backend

# Format code with black
black app/ tests/

# Check formatting without changes
black --check app/ tests/

# Run flake8 linter
flake8 app/ tests/

# Run mypy type checker
mypy app/
```

#### Frontend Linting and Formatting

```bash
cd frontend

# Run ESLint
npm run lint
# or
pnpm lint

# Fix ESLint issues automatically
npm run lint -- --fix

# Format code with Prettier
npx prettier --write "**/*.{ts,tsx,js,jsx,json,css,md}"

# Check formatting without changes
npx prettier --check "**/*.{ts,tsx,js,jsx,json,css,md}"
```

### Database Management

#### Create a New Migration

```bash
cd backend

# Auto-generate migration from model changes
alembic revision --autogenerate -m "Description of changes"

# Create empty migration (manual)
alembic revision -m "Description of changes"
```

#### Apply Migrations

```bash
# Upgrade to latest version
alembic upgrade head

# Upgrade to specific version
alembic upgrade <revision_id>

# Downgrade one version
alembic downgrade -1

# Downgrade to specific version
alembic downgrade <revision_id>

# Show current version
alembic current

# Show migration history
alembic history
```

#### Reset Database (Development Only)

```bash
# Downgrade all migrations
alembic downgrade base

# Re-apply all migrations
alembic upgrade head
```

## API Usage Examples

### Using curl

```bash
# List all todos
curl http://localhost:8000/api/v1/todos

# Create a new todo
curl -X POST http://localhost:8000/api/v1/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "completed": false}'

# Get a specific todo
curl http://localhost:8000/api/v1/todos/{todo_id}

# Update a todo
curl -X PUT http://localhost:8000/api/v1/todos/{todo_id} \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries and cook dinner", "completed": true}'

# Delete a todo
curl -X DELETE http://localhost:8000/api/v1/todos/{todo_id}
```

### Using Python requests

```python
import requests

BASE_URL = "http://localhost:8000/api/v1"

# List all todos
response = requests.get(f"{BASE_URL}/todos")
todos = response.json()

# Create a new todo
response = requests.post(
    f"{BASE_URL}/todos",
    json={"title": "Buy groceries", "completed": False}
)
new_todo = response.json()

# Update a todo
response = requests.put(
    f"{BASE_URL}/todos/{todo_id}",
    json={"completed": True}
)
updated_todo = response.json()

# Delete a todo
response = requests.delete(f"{BASE_URL}/todos/{todo_id}")
```

## Troubleshooting

### Backend Issues

#### Database Connection Errors

**Problem**: `sqlalchemy.exc.OperationalError: could not connect to server`

**Solutions**:
1. Verify DATABASE_URL in `.env` is correct
2. Check Neon DB project is active (not suspended)
3. Verify network connectivity
4. Check if SSL mode is required: add `?sslmode=require` to connection string

#### Migration Errors

**Problem**: `alembic.util.exc.CommandError: Can't locate revision identified by`

**Solutions**:
1. Check if database is in sync: `alembic current`
2. Reset migrations: `alembic downgrade base && alembic upgrade head`
3. Verify alembic/versions/ directory has migration files

#### Import Errors

**Problem**: `ModuleNotFoundError: No module named 'app'`

**Solutions**:
1. Ensure virtual environment is activated
2. Verify you're in the `backend/` directory
3. Reinstall dependencies: `pip install -r requirements.txt`

### Frontend Issues

#### API Connection Errors

**Problem**: `Failed to fetch` or CORS errors

**Solutions**:
1. Verify backend is running on http://localhost:8000
2. Check NEXT_PUBLIC_API_URL in `.env.local`
3. Verify CORS_ORIGINS in backend `.env` includes http://localhost:3000

#### Build Errors

**Problem**: TypeScript compilation errors

**Solutions**:
1. Delete `.next/` directory: `rm -rf .next`
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check TypeScript version compatibility

#### Styling Issues

**Problem**: Tailwind CSS not working

**Solutions**:
1. Verify `tailwind.config.ts` is properly configured
2. Check `globals.css` imports Tailwind directives
3. Restart dev server: `npm run dev`

## Development Tips

### Hot Reloading

- **Backend**: FastAPI auto-reloads on file changes (with `--reload` flag)
- **Frontend**: Next.js auto-reloads on file changes

### API Documentation

- Access interactive API docs at http://localhost:8000/docs
- Test endpoints directly from the Swagger UI
- View request/response schemas

### Database Inspection

Using Neon DB Console:
1. Log in to [console.neon.tech](https://console.neon.tech)
2. Select your project
3. Use SQL Editor to run queries

Using psql (if installed):
```bash
psql "postgresql://user:password@host/database?sslmode=require"

# List tables
\dt

# Describe todos table
\d todos

# Query todos
SELECT * FROM todos;
```

### VS Code Extensions (Recommended)

- **Backend**:
  - Python (Microsoft)
  - Pylance
  - Black Formatter
  - autoDocstring

- **Frontend**:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript Vue Plugin (Volar)

## Next Steps

After completing the setup:

1. ✅ Verify backend is running and accessible
2. ✅ Verify frontend is running and can connect to backend
3. ✅ Run tests to ensure everything works
4. 📋 Review the [spec.md](./spec.md) for feature requirements
5. 📋 Review the [plan.md](./plan.md) for implementation strategy
6. 🚀 Ready to run `/sp.tasks` to generate task breakdown
7. 🚀 Ready to run `/sp.implement` to start implementation

## Additional Resources

- **FastAPI Documentation**: https://fastapi.tiangolo.com/
- **Next.js Documentation**: https://nextjs.org/docs
- **SQLAlchemy Documentation**: https://docs.sqlalchemy.org/
- **Neon DB Documentation**: https://neon.tech/docs
- **Tailwind CSS Documentation**: https://tailwindcss.com/docs
