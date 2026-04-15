# PPF Superadmin Frontend

A **production-grade React + TypeScript application** built using **Vite**, following a **modular, scalable, and enterprise-level architecture**.

---

## Tech Stack

- React (v19)
- TypeScript
- Vite
- Redux Toolkit
- Redux Persist
- Axios (with interceptors)
- React Router
- ESLint + Prettier
- Husky + lint-staged
- Environment validation (Yup)

---

### Key Principles

- **Feature-based modular structure**
- **Separation of concerns**
- **Scalable for micro-frontends**
- **Production-ready code organization**

---

## Setup & Installation

### 1️ Clone Repository

```bash
git clone <repo-url>
cd progresspathsystem-superadmin-frontend
```

### 2️ Install Dependencies

```bash
pnpm install
```

### 3️ Run Development Server

```bash
pnpm dev
```

### 4️ Run Production Mode

```bash
pnpm dev:prod
```

---

## Environment Configuration

Create environment files:

```
.env.development
.env.production
```

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_ENV=development
```

### Validation

Environment variables are validated using **Yup** to avoid runtime issues.

---

## Code Quality

### ESLint

- TypeScript rules
- React Hooks rules
- Import order enforcement

### Prettier

- Consistent formatting
- Auto format on save

---

## Git Hooks (Husky)

Pre-commit checks:

- ESLint
- Prettier
- TypeCheck

```bash
pnpm prepare
```

## Scripts

```json
{
  "dev": "vite --mode development",
  "dev:prod": "vite --mode production",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "format": "prettier --write .",
  "type-check": "tsc --project tsconfig.app.json --noEmit",
  "preview": "vite preview"
}
```

## Best Practices Followed

- No direct Redux usage inside axios
- Centralized config & services
- Typed APIs & state
- Modular scalable architecture
- Clean separation of concerns

---

## License

MetaSquare Technologies P.V.T L.T.D

---

## 👨‍💻 Project Setup

Rishav Kumar
