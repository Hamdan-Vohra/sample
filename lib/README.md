# API Integration Helpers

This folder contains a small, reusable integration layer between the frontend and the backend API described in `apis.md`.

Structure:

- `api-client.ts` - a thin `fetch` wrapper using `NEXT_PUBLIC_API_BASE` (defaults to `/api/v1`).
- `api-types.ts` - TypeScript interfaces for common request/response payloads.
- `services/` - modular functions for each area (analysis, projects, assets, voice, render, templates).
- `hooks/` - React hooks that wrap services to manage loading/error state for components.

Usage quickstart:

1. Set `NEXT_PUBLIC_API_BASE` in your environment to point to the backend (if different from the default).
2. Import services or hooks where needed, e.g.:

```ts
import { analyzeUrl } from '../lib/services/analysis';
// or
import { useAnalyzeUrl } from '../hooks/useAnalyzeUrl';
```

Notes:
- The client uses the browser `fetch` API to avoid adding new dependencies.
- Error responses include `status` and `body` fields on thrown Error objects for easier debugging.
