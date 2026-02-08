# Todo API Backend

A FastAPI-based REST API for managing todo items with PostgreSQL/Neon DB storage.

## Features

- ✅ Create, read, update, and delete todos
- ✅ Toggle todo completion status
- ✅ RESTful API design
- ✅ PostgreSQL database with Alembic migrations
- ✅ Type-safe with Pydantic schemas
- ✅ CORS support for frontend integration

## Prerequisites

- Python 3.11 or higher
- PostgreSQL database (Neon DB recommended)
- pip or poetry for dependency management

## Setup

### 1. Create Virtual Environment

```bash
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
pip install -r requirements-dev.txt
```

### 3. Configure Environment

Create a `.env` file in the `backend/` directory:

```bash
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
ENVIRONMENT=development
DEBUG=true
CORS_ORIGINS=["http://localhost:3000"]
```

Replace `DATABASE_URL` with your actual Neon DB connection string.

### 4. Run Database Migrations

```bash
alembic upgrade head
```

### 5. Start the Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API**: http://localhost:8000
- **API Docs (Swagger)**: http://localhost:8000/docs
- **API Docs (ReDoc)**: http://localhost:8000/redoc
- **Health Check**: http://localhost:8000/health

## API Endpoints

### Todos

- `GET /api/v1/todos` - List all todos
- `POST /api/v1/todos` - Create a new todo
- `GET /api/v1/todos/{id}` - Get a specific todo
- `PUT /api/v1/todos/{id}` - Update a todo
- `PATCH /api/v1/todos/{id}/toggle` - Toggle completion status
- `DELETE /api/v1/todos/{id}` - Delete a todo

### Health

- `GET /health` - Health check endpoint

## Development

### Running Tests

```bash
pytest
```

### Code Quality

```bash
# Format code
black app/ tests/

# Lint code
flake8 app/ tests/

# Type checking
mypy app/
```

### Database Migrations

```bash
# Create a new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback one migration
alembic downgrade -1

# Show current version
alembic current
```

## Project Structure

```
backend/
├── app/
│   ├── api/          # API routes and endpoints
│   ├── core/         # Configuration and security
│   ├── db/           # Database setup and session management
│   ├── models/       # SQLAlchemy models
│   ├── schemas/      # Pydantic schemas
│   ├── services/     # Business logic layer
│   └── main.py       # FastAPI application entry
├── alembic/          # Database migrations
├── tests/            # Test suite
└── requirements.txt  # Python dependencies
```

## Technology Stack

- **FastAPI**: Modern web framework for building APIs
- **SQLAlchemy**: SQL toolkit and ORM
- **Alembic**: Database migration tool
- **Pydantic**: Data validation using Python type annotations
- **PostgreSQL**: Relational database (via Neon DB)
- **Uvicorn**: ASGI server

## License

MIT
