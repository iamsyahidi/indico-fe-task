# TaskFlow - Task Management Dashboard

A production-quality task management dashboard built with React + Vite, featuring project and task management with a modern UI.

## Tech Stack

- **Build Tool:** Vite
- **UI Framework:** React.js (JavaScript)
- **Routing:** React Router v6
- **Server State:** TanStack Query (React Query)
- **UI Library:** Material UI (MUI) v5
- **HTTP Client:** Axios (with interceptors)
- **API Mocking:** MSW (Mock Service Worker)
- **Forms:** React Hook Form + Zod
- **Dates:** date-fns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Demo Credentials

```
Email: admin@example.com
Password: password123
```

## Project Structure

```
src/
├── api/                    # Axios instance & API functions
│   ├── axios.js           # Configured Axios instance
│   ├── auth.js            # Auth API calls
│   ├── projects.js        # Project API calls
│   └── tasks.js           # Task API calls
├── components/            # Reusable UI components
│   ├── common/            # Generic components
│   ├── layout/            # Layout components
│   ├── dashboard/         # Dashboard components
│   ├── projects/          # Project-specific components
│   └── tasks/             # Task-specific components
├── hooks/                 # Custom hooks
│   ├── useAuth.js         # Auth hook
│   ├── useSnackbar.js     # Notification hook
│   └── queries/           # React Query hooks
├── context/               # React Context providers
│   ├── AuthContext.jsx    # Auth state management
│   └── SnackbarContext.jsx # Notification management
├── pages/                 # Route pages
│   ├── Dashboard.jsx      # / - Summary page
│   ├── Login.jsx          # /login
│   ├── Projects.jsx       # /projects
│   └── ProjectDetail.jsx  # /projects/:id
├── mocks/                 # MSW setup
│   ├── browser.js         # MSW browser setup
│   ├── handlers.js        # API handlers
│   └── data.js            # Mock data
├── theme/                 # MUI theme configuration
├── utils/                 # Utility functions
├── App.jsx                # Main app with routing
└── main.jsx               # Entry point
```

## Features

### Authentication
- Login/logout with JWT token
- Protected routes
- Persistent authentication

### Dashboard
- Project and task statistics
- Tasks by status breakdown
- Upcoming due dates

### Projects
- List projects with search and filter
- Create, edit, delete projects
- Project detail with tasks

### Tasks
- Task table with inline status change
- Optimistic updates
- Create and delete tasks
- Pagination for large task lists

## Technical Decisions

1. **MSW for API Mocking:** Enables realistic API simulation during development without a backend.

2. **React Query:** Handles server state with automatic caching, refetching, and optimistic updates.

3. **MUI v5:** Provides a comprehensive, accessible component library with theming support.

4. **React Hook Form + Zod:** Efficient form handling with type-safe validation.

5. **Axios Interceptors:** Centralized auth token injection and error handling.

## Responsive Design

- Mobile-first approach
- Collapsible sidebar on mobile
- Responsive grid layouts
- Touch-friendly interactions

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## License

MIT
