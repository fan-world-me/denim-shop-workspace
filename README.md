# Denim House Workspace

A modern e-commerce monorepo for "Denim House", featuring a React frontend and a Node.js/Express backend.

## Project Structure

This project is organized as a pnpm monorepo:

- **artifacts/denim-shop**: React 19 frontend with Vite, TypeScript, and Tailwind CSS.
- **artifacts/api-server**: Node.js/Express 5 backend (in-memory storage).
- **lib/api-client-react**: Auto-generated React Query hooks for API communication.
- **lib/api-zod**: Auto-generated Zod schemas for validation.
- **lib/api-spec**: OpenAPI specification (YAML).

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS, shadcn/ui, Wouter, TanStack Query.
- **Backend**: Node.js, Express 5, TypeScript.
- **Workflow**: pnpm workspaces, Zod, OpenAPI.

## Features

- **Catalog**: Filterable product catalog (tags, size, color, price, category).
- **Search**: Search by name, tags, or unique ID (`DNM-XXXXXXXX`).
- **Product Details**: Size/color selection, image gallery.
- **Cart**: Fully functional local storage-based cart.
- **Authentication**: JWT-based login and registration.
- **Chat**: Real-time-like chat with automated seller responses.
- **Contact Form**: Email integration via Web3Forms.
- **Themes**: Support for light and dark modes.

## Quick Start

### 1. Prerequisites

Ensure you have Node.js 20+ and pnpm installed.

```bash
npm install -g pnpm
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Running the Project

You need to run both the API server and the frontend.

#### Start API Server (Terminal 1)

```bash
pnpm --filter @workspace/api-server run dev
```

The server will be available at `http://localhost:8080`.

#### Start Frontend (Terminal 2)

```bash
pnpm --filter @workspace/denim-shop run dev
```

The app will be available at `http://localhost:5173`.

## License

This project is licensed under the GNU General Public License v3.0. See the [LICENSE](LICENSE) file for details.
