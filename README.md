# LHQ Frontend

A modern, responsive React frontend application built with TypeScript, Vite, and TailwindCSS for the Legal Help Query (LHQ) platform. This application provides a user-friendly interface for booking legal consultations, case management, and connecting with qualified lawyers.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [API Integration](#api-integration)
- [Authentication](#authentication)
- [Contributing](#contributing)

## Features

- **User Authentication** - Secure login and registration system
- **Lawyer Discovery** - Browse and search for qualified lawyers
- **Booking System** - Schedule consultations with lawyers
- **Case Management** - Track and manage legal cases
- **Review System** - Rate and review lawyer services
- **User Dashboard** - Personalized user portal
- **Responsive Design** - Mobile-first, responsive UI
- **Type Safety** - Full TypeScript support
- **State Management** - Zustand for efficient state handling
- **Data Fetching** - React Query for server state management
- **Form Validation** - Zod schema validation

## Tech Stack

- **Framework**: [React 19](https://react.dev/) - UI library
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Build Tool**: [Vite 8](https://vitejs.dev/) - Fast build tool
- **Routing**: [React Router 7](https://reactrouter.com/)
- **State Management**: [Zustand 5](https://github.com/pmndrs/zustand) - Lightweight state management
- **Data Fetching**: [React Query 5](https://tanstack.com/query/latest) - Server state management
- **HTTP Client**: [Axios](https://axios-http.com/) - Promise-based HTTP client
- **Validation**: [Zod 4](https://zod.dev/) - TypeScript-first schema validation
- **Linting**: [ESLint](https://eslint.org/) - Code quality
- **Styling**: CSS Modules (customize as needed)

## Project Structure

```
lhq-frontend/
├── src/
│   ├── api/                    # API configuration and endpoints
│   │   ├── axios.ts           # Axios instance configuration
│   │   └── endpoints.ts       # API endpoint definitions
│   ├── features/              # Feature-based modules
│   │   └── auth/              # Authentication feature
│   │       ├── hooks/         # Custom hooks
│   │       │   └── useAuth.ts
│   │       ├── schemas/       # Zod validation schemas
│   │       ├── services/      # API services
│   │       └── store/         # Zustand stores
│   ├── lib/                   # Utility libraries
│   │   └── queryClient.ts     # React Query configuration
│   ├── types/                 # TypeScript types and interfaces
│   ├── store/                 # Global store
│   ├── assets/                # Static assets
│   ├── App.tsx                # Root component
│   ├── index.css              # Global styles
│   └── main.tsx               # Entry point
├── public/                    # Static files
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── eslint.config.js           # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Backend server running (see [LHQ Backend](../LHQ_Backend/README.md))

### Installation

1. **Clone the repository** (if not already done)

   ```bash
   cd lhq-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create environment configuration** (if needed)

   ```bash
   cp .env.example .env.local
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## Available Scripts

### `npm run dev`

Starts the development server with Hot Module Replacement (HMR)

### `npm run build`

Compiles TypeScript and builds the application for production

```bash
npm run build
```

Output is generated in the `dist/` directory

### `npm run lint`

Runs ESLint to check code quality and style

```bash
npm run lint
```

### `npm run preview`

Previews the production build locally

```bash
npm run preview
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=LHQ
```

**Note**: Environment variables must be prefixed with `VITE_` to be accessible in the client-side code.

## 🔌 API Integration

API configuration is centralized in `src/api/`:

- **axios.ts** - Axios instance with base URL and interceptors
- **endpoints.ts** - All API endpoints definitions

Example API call using React Query:

```typescript
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/axios";

const getLawyers = () => apiClient.get("/lawyers");

export const useLawyers = () => {
  return useQuery({
    queryKey: ["lawyers"],
    queryFn: getLawyers,
  });
};
```

## Authentication

Authentication is managed through:

- **Store**: Zustand store at `src/features/auth/store/auth.store.ts`
- **Service**: API service at `src/features/auth/services/auth.service.ts`
- **Hook**: Custom hook at `src/features/auth/hooks/useAuth.ts`
- **Schemas**: Zod validation schemas at `src/features/auth/schemas/auth.schemas.ts`
- **Types**: TypeScript interfaces at `src/types/auth.types.ts` and `src/types/auth.state.ts`

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## License

This project is part of the LHQ (Legal Help Query) platform. See the LICENSE file for details.
