# Todo Web App Frontend

A modern, responsive todo list application built with Next.js 14, React 18, and TypeScript.

## Features

- ✅ Create, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Real-time updates
- ✅ Responsive design with Tailwind CSS
- ✅ Type-safe with TypeScript
- ✅ Client-side validation

## Prerequisites

- Node.js 18.x or higher
- npm or pnpm

## Setup

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Configure Environment

Create a `.env.local` file in the `frontend/` directory:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
# or
pnpm dev
```

The application will be available at http://localhost:3000

## Development

### Running Tests

```bash
npm test
# or
pnpm test

# Watch mode
npm test -- --watch

# With coverage
npm test -- --coverage
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code with Prettier
npx prettier --write "**/*.{ts,tsx,js,jsx,json,css,md}"

# Check formatting
npx prettier --check "**/*.{ts,tsx,js,jsx,json,css,md}"
```

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── components/      # React components
│   │   ├── ui/         # Reusable UI components
│   │   ├── TodoForm.tsx
│   │   ├── TodoItem.tsx
│   │   └── TodoList.tsx
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── lib/
│   ├── api.ts          # API client utilities
│   ├── todoApi.ts      # Todo-specific API functions
│   └── types.ts        # TypeScript type definitions
├── public/             # Static assets
└── tests/              # Test files
```

## Technology Stack

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Jest**: Testing framework
- **React Testing Library**: Component testing utilities

## Components

### TodoForm
Form component for creating new todos with validation.

### TodoList
Container component that displays all todos with empty state handling.

### TodoItem
Individual todo item with inline editing, completion toggle, and delete functionality.

### UI Components
- **Button**: Reusable button with variants (primary, secondary, danger)
- **Input**: Text input with label and error message support
- **Checkbox**: Styled checkbox component

## API Integration

The frontend communicates with the backend API through the `todoApi.ts` module:

- `createTodo(data)` - Create a new todo
- `getTodos()` - Fetch all todos
- `getTodo(id)` - Fetch a single todo
- `updateTodo(id, data)` - Update a todo
- `toggleTodoCompletion(id)` - Toggle completion status
- `deleteTodo(id)` - Delete a todo

## License

MIT
