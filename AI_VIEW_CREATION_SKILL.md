# AI View Creation Skill — FormFlow

## Purpose

This skill is a concise, machine-readable guideline for the AI assistant to create new UI views, pages and components inside the FormFlow frontend while respecting the project's architecture and conventions.

## When to use

- Create new pages under `(auth)` or `(public)` groups
- Add client components for interactive forms, modals, or tables
- Scaffold server components for data-fetching pages

## Rules & Conventions

1. App Router only (Next.js 14). Use `src/app/` and route groups `(auth)` and `(public)`.
2. Server vs Client:
   - Server components by default (no `"use client"`) for layouts and pages that only render data.
   - Add `"use client"` at the top of files that use `useState`, `useEffect`, event handlers, `react-hook-form`, or client hooks.
3. Data fetching:
   - Server components may call services directly.
   - Client components should call hooks (`useFormularios`, `useCategorias`, etc.).
4. Validation: Always use Zod + `react-hook-form` for forms.
5. UI components: Prefer `@/components/ui` (shadcn) primitives. Reuse `DashboardCards`, `Card`, `Button`, `Input`, `Label`.
6. Types & Services: Use types from `@/types` and service methods from `@/services/*.service.ts`.
7. Styling: Tailwind classes; follow color tokens in `@/lib/constants.ts`.
8. Route metadata: add `export const metadata = { title, description }`.
9. Dynamic pages: Use `export const dynamic = "force-dynamic";` for pages that depend on auth or runtime data.

## Template Checklist (always include)

- [ ] Path under `src/app/` with appropriate route group
- [ ] `metadata` object present
- [ ] `dynamic` export when page requires runtime data
- [ ] Server vs Client directive set correctly
- [ ] Zod schema for forms (if applicable)
- [ ] Hook(s) usage for data access (client components)
- [ ] Use `@/components/ui/*` primitives for layout
- [ ] Update `src/types` if new domain types are required
- [ ] Unit: minimal text/placeholder content for stubs

## Minimal Page Example

Server page that shows a card and links:

```tsx
export const dynamic = "force-dynamic";
export const metadata = { title: "Mi Vista" };

export default function MiVistaPage() {
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-2xl font-bold">Mi Vista</h1>
      <p className="text-sm text-gray-600">Descripción breve</p>
    </main>
  );
}
```

## Creating Interactive Forms

- Create Zod schema in the same file or `src/lib/schemas/`.
- Add a client component with `"use client"`, `react-hook-form`, `zodResolver`.
- Use `formularioService.createFormulario()` to post data.

## Where to add the generated files

- Pages: `src/app/(auth)/...` or `src/app/(public)/...`
- Reusable components: `src/components/*`
- Services: `src/services/*` (prefer adding new methods to existing services)
- Types: `src/types/index.ts`

## Example prompt fragment for AI

When asked to "create a new view", follow this minimal instruction to generate files:

- Create server page at `src/app/<group>/<route>/page.tsx` with `metadata` and `dynamic`.
- If interactive, add client component in `src/components/<area>/`.
- Register types/services if needed and keep changes minimal and consistent.

---

Follow this skill strictly to avoid breaking the app architecture. Include only the files requested in the task; don't modify unrelated files.
