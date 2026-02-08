# Tasks: Basic Todo List with CRUD Operations

**Input**: Design documents from `/specs/001-todo-crud/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/openapi.yaml

**Tests**: No test tasks included (not explicitly requested in specification)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create backend directory structure (app/, tests/, alembic/) per plan.md
- [X] T002 Create frontend directory structure (app/, lib/, public/, tests/) per plan.md
- [X] T003 [P] Initialize Python project with requirements.txt and requirements-dev.txt in backend/
- [X] T004 [P] Initialize Next.js project with package.json and TypeScript configuration in frontend/
- [X] T005 [P] Configure black, flake8, mypy in backend/pyproject.toml and backend/.flake8
- [X] T006 [P] Configure ESLint, Prettier, Tailwind CSS in frontend/.eslintrc.json, frontend/.prettierrc, frontend/tailwind.config.ts
- [X] T007 [P] Create backend/.env.example with DATABASE_URL, ENVIRONMENT, DEBUG, CORS_ORIGINS
- [X] T008 [P] Create frontend/.env.local.example with NEXT_PUBLIC_API_URL
- [X] T009 [P] Create backend/.gitignore with Python patterns (venv/, __pycache__/, .env, etc.)
- [X] T010 [P] Create frontend/.gitignore with Node.js patterns (node_modules/, .next/, .env.local, etc.)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T011 Setup Alembic in backend/alembic/ with alembic.ini and env.py
- [X] T012 Create SQLAlchemy base in backend/app/db/base.py
- [X] T013 Create database session management in backend/app/db/session.py with async engine
- [X] T014 Create database initialization in backend/app/db/init_db.py
- [X] T015 Create core configuration in backend/app/core/config.py with Pydantic Settings
- [X] T016 Create CORS and security configuration in backend/app/core/security.py
- [X] T017 Create FastAPI application entry in backend/app/main.py with CORS middleware
- [X] T018 Create API dependency injection in backend/app/api/deps.py for database sessions
- [X] T019 Create API router structure in backend/app/api/v1/api.py
- [X] T020 [P] Create Next.js root layout in frontend/app/layout.tsx
- [X] T021 [P] Create global styles in frontend/app/globals.css with Tailwind directives
- [X] T022 [P] Create API client utilities in frontend/lib/api.ts with base URL and error handling
- [X] T023 [P] Create shared TypeScript types in frontend/lib/types.ts (copy from contracts/types.ts)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Create and View Todos (Priority: P1) 🎯 MVP

**Goal**: Users can create new todo items and view their complete list of todos

**Independent Test**: Create multiple todos through the UI and verify they appear in the list with persistence across page refreshes

### Backend Implementation for User Story 1

- [X] T024 [P] [US1] Create Todo SQLAlchemy model in backend/app/models/todo.py with id, title, completed, created_at, updated_at
- [X] T025 [P] [US1] Create Pydantic schemas in backend/app/schemas/todo.py (TodoBase, TodoCreate, TodoResponse)
- [X] T026 [US1] Create initial Alembic migration for todos table in backend/alembic/versions/001_create_todos_table.py
- [X] T027 [US1] Create todo service layer in backend/app/services/todo.py with create_todo() and get_todos() functions
- [X] T028 [US1] Implement POST /api/v1/todos endpoint in backend/app/api/v1/endpoints/todos.py
- [X] T029 [US1] Implement GET /api/v1/todos endpoint in backend/app/api/v1/endpoints/todos.py
- [X] T030 [US1] Register todos router in backend/app/api/v1/api.py

### Frontend Implementation for User Story 1

- [X] T031 [P] [US1] Create reusable Button component in frontend/app/components/ui/Button.tsx
- [X] T032 [P] [US1] Create reusable Input component in frontend/app/components/ui/Input.tsx
- [X] T033 [US1] Create TodoForm component in frontend/app/components/TodoForm.tsx with title input and submit
- [X] T034 [US1] Create TodoItem component in frontend/app/components/TodoItem.tsx to display single todo
- [X] T035 [US1] Create TodoList component in frontend/app/components/TodoList.tsx to display all todos
- [X] T036 [US1] Implement createTodo() API function in frontend/lib/todoApi.ts
- [X] T037 [US1] Implement getTodos() API function in frontend/lib/todoApi.ts
- [X] T038 [US1] Create main page in frontend/app/page.tsx integrating TodoForm and TodoList

**Checkpoint**: At this point, User Story 1 should be fully functional - users can create and view todos

---

## Phase 4: User Story 2 - Mark Todos as Complete/Incomplete (Priority: P2)

**Goal**: Users can toggle the completion status of their todos to track progress

**Independent Test**: Create todos (using P1 functionality) and toggle their completion status, verifying visual changes and persistence

### Backend Implementation for User Story 2

- [X] T039 [US2] Add toggle_completion() function to backend/app/services/todo.py
- [X] T040 [US2] Implement PATCH /api/v1/todos/{todo_id}/toggle endpoint in backend/app/api/v1/endpoints/todos.py

### Frontend Implementation for User Story 2

- [X] T041 [P] [US2] Create reusable Checkbox component in frontend/app/components/ui/Checkbox.tsx
- [X] T042 [US2] Add checkbox to TodoItem component in frontend/app/components/TodoItem.tsx
- [X] T043 [US2] Implement toggleTodoCompletion() API function in frontend/lib/todoApi.ts
- [X] T044 [US2] Add visual styling for completed todos (strikethrough, opacity) in frontend/app/components/TodoItem.tsx

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Edit Todo Details (Priority: P3)

**Goal**: Users can modify the title of existing todos to correct mistakes or update information

**Independent Test**: Create todos (P1), edit their content, and verify changes persist with completion status preserved

### Backend Implementation for User Story 3

- [X] T045 [P] [US3] Create TodoUpdate Pydantic schema in backend/app/schemas/todo.py
- [X] T046 [US3] Add update_todo() function to backend/app/services/todo.py
- [X] T047 [US3] Implement GET /api/v1/todos/{todo_id} endpoint in backend/app/api/v1/endpoints/todos.py
- [X] T048 [US3] Implement PUT /api/v1/todos/{todo_id} endpoint in backend/app/api/v1/endpoints/todos.py

### Frontend Implementation for User Story 3

- [X] T049 [US3] Add edit mode state to TodoItem component in frontend/app/components/TodoItem.tsx
- [X] T050 [US3] Add Edit and Cancel buttons to TodoItem component in frontend/app/components/TodoItem.tsx
- [X] T051 [US3] Implement inline editing with input field in TodoItem component in frontend/app/components/TodoItem.tsx
- [X] T052 [US3] Implement getTodo() API function in frontend/lib/todoApi.ts
- [X] T053 [US3] Implement updateTodo() API function in frontend/lib/todoApi.ts

**Checkpoint**: All user stories 1, 2, and 3 should now be independently functional

---

## Phase 6: User Story 4 - Delete Todos (Priority: P4)

**Goal**: Users can permanently remove todos they no longer need

**Independent Test**: Create todos (P1) and delete them with confirmation, verifying they no longer appear after page refresh

### Backend Implementation for User Story 4

- [X] T054 [US4] Add delete_todo() function to backend/app/services/todo.py
- [X] T055 [US4] Implement DELETE /api/v1/todos/{todo_id} endpoint in backend/app/api/v1/endpoints/todos.py

### Frontend Implementation for User Story 4

- [X] T056 [US4] Add Delete button to TodoItem component in frontend/app/components/TodoItem.tsx
- [X] T057 [US4] Implement confirmation dialog for delete action in frontend/app/components/TodoItem.tsx
- [X] T058 [US4] Implement deleteTodo() API function in frontend/lib/todoApi.ts
- [X] T059 [US4] Add optimistic UI update for delete in TodoList component in frontend/app/components/TodoList.tsx

**Checkpoint**: All user stories should now be independently functional with complete CRUD operations

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final touches

- [X] T060 [P] Add loading states to all async operations in frontend/app/components/
- [X] T061 [P] Add error handling and user-friendly error messages in frontend/lib/api.ts
- [X] T062 [P] Add empty state message when no todos exist in frontend/app/components/TodoList.tsx
- [X] T063 [P] Add input validation (max length, empty check) in frontend/app/components/TodoForm.tsx
- [X] T064 [P] Add API health check endpoint GET /health in backend/app/main.py
- [X] T065 [P] Create backend/README.md with setup and running instructions
- [X] T066 [P] Create frontend/README.md with setup and running instructions
- [X] T067 Verify quickstart.md instructions work end-to-end
- [X] T068 Run black, flake8, mypy on backend code and fix any issues
- [X] T069 Run ESLint and Prettier on frontend code and fix any issues
- [X] T070 [P] Add docstrings to all backend service functions in backend/app/services/todo.py
- [X] T071 [P] Add JSDoc comments to frontend API functions in frontend/lib/api.ts

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4)
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Builds on US1 but independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Builds on US1 but independently testable
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - Builds on US1 but independently testable

### Within Each User Story

- Backend tasks before frontend tasks (API must exist before UI can consume it)
- Models before services
- Services before endpoints
- Schemas alongside models
- UI components can be built in parallel if they don't depend on each other
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T003-T010)
- Foundational tasks T020-T023 can run in parallel (frontend setup while backend is being configured)
- Within US1: T024-T025 (backend models/schemas) and T031-T032 (frontend UI components) can run in parallel
- Within US2: T041 (Checkbox component) can be built in parallel with backend work
- Within US3: T045 (schema) can be done in parallel with T046 (service function)
- All Polish tasks marked [P] can run in parallel (T060-T066, T070-T071)

---

## Parallel Example: User Story 1

```bash
# Backend and frontend can work in parallel after foundational phase:

# Backend team:
Task T024: "Create Todo SQLAlchemy model"
Task T025: "Create Pydantic schemas"
# Then: T026 → T027 → T028-T030

# Frontend team (can start in parallel):
Task T031: "Create Button component"
Task T032: "Create Input component"
# Then: T033 → T034 → T035 → T036-T038
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T010)
2. Complete Phase 2: Foundational (T011-T023) - CRITICAL
3. Complete Phase 3: User Story 1 (T024-T038)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready - you now have a working todo app!

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 (T024-T038) → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 (T039-T044) → Test independently → Deploy/Demo (now with completion tracking)
4. Add User Story 3 (T045-T053) → Test independently → Deploy/Demo (now with editing)
5. Add User Story 4 (T054-T059) → Test independently → Deploy/Demo (full CRUD complete)
6. Add Polish (T060-T071) → Final production-ready version

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together (T001-T023)
2. Once Foundational is done:
   - Developer A: User Story 1 Backend (T024-T030)
   - Developer B: User Story 1 Frontend (T031-T038)
3. After US1 complete:
   - Developer A: User Story 2 (T039-T044)
   - Developer B: User Story 3 (T045-T053)
   - Developer C: User Story 4 (T054-T059)
4. All developers: Polish tasks in parallel (T060-T071)

---

## Task Summary

- **Total Tasks**: 71
- **Setup Phase**: 10 tasks
- **Foundational Phase**: 13 tasks (BLOCKING)
- **User Story 1 (P1)**: 15 tasks (MVP)
- **User Story 2 (P2)**: 6 tasks
- **User Story 3 (P3)**: 10 tasks
- **User Story 4 (P4)**: 6 tasks
- **Polish Phase**: 11 tasks

**Parallel Opportunities**: 20 tasks marked [P] can run in parallel with other tasks

**MVP Scope**: Phases 1-3 (T001-T038) = 38 tasks for minimum viable product

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Backend tasks generally precede frontend tasks (API-first approach)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- No test tasks included (not requested in specification)
- All file paths follow plan.md structure with /backend and /frontend separation
