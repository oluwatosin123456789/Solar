---
name: frontend
description: "Use when: developing React/Next.js components, debugging frontend issues, optimizing performance, reviewing code, or establishing frontend best practices. Guides component creation, troubleshooting, and quality standards for Solar-Website."
---

# Frontend Development Skill

**Applies to:** React/Next.js component development, styling, testing, performance, and code review for the Solar-Website project.

---

## 1. Component Development Workflow

### 1.1 Planning
- [ ] Define component scope: Is it reusable, container-only, or page-specific?
- [ ] Identify props and state requirements
- [ ] Document component responsibilities in a comment block
- [ ] Sketch folder structure: `components/`, `lib/`, `hooks/`, `utils/`

### 1.2 Implementation Checklist
- [ ] Use TypeScript for type safety
- [ ] Follow naming convention: PascalCase for components, camelCase for utilities
- [ ] Create reusable components in `/components` (shared across pages)
- [ ] Keep page-specific logic in `/app` (Next.js App Router)
- [ ] Implement proper prop drilling or context to avoid prop hell
- [ ] Add JSDoc comments for complex logic
- [ ] Lazy load heavy components: `dynamic(() => import('...'), { ssr: false })`

### 1.3 Styling Standards
- [ ] Use Tailwind CSS for utility-first styling (if configured)
- [ ] Define design tokens in `globals.css` or a CSS variables file
- [ ] Avoid inline styles; use component-level CSS modules for scoped styling if needed
- [ ] Ensure mobile-first responsive design (test at 375px, 768px, 1024px, 1440px)
- [ ] Verify color contrast (WCAG AA minimum)

### 1.4 Testing & Validation
- [ ] Add unit tests for logic-heavy components (Jest + React Testing Library)
- [ ] Test props variations and edge cases
- [ ] Verify accessibility: keyboard navigation, ARIA labels, screen reader compatibility
- [ ] Test in multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Check Lighthouse score: aim for 90+ on Accessibility, Performance, Best Practices

### 1.5 Documentation
- [ ] Add a comment block explaining component purpose
- [ ] Document any custom hooks used
- [ ] Include usage examples in a `README.md` if component is complex
- [ ] Add Storybook story if design system component

---

## 2. Debugging & Troubleshooting Workflow

### 2.1 Symptom Diagnosis
- [ ] Reproduce the issue consistently (note browser, OS, screen size)
- [ ] Check browser console for errors/warnings
- [ ] Verify Network tab: any failed API calls? Check response status and payload
- [ ] Use React DevTools to inspect component state and props
- [ ] Check performance: is re-rendering excessive? Profile with DevTools Profiler

### 2.2 Common Next.js Issues & Solutions

| Issue | Diagnostic Steps | Fix |
|-------|------------------|-----|
| **Hydration mismatch** | Check browser console for `Warning: Expected...` | Ensure SSR output matches client. Wrap dynamic content in `useEffect()` or mark component with `'use client'` |
| **Page loads but content missing** | Network tab shows data, console is clean | Check if data fetching happens on server vs client. Use `getServerSideProps` or `fetch()` in server components |
| **Slow page load** | Lighthouse shows slow First Contentful Paint (FCP) | Split code with `dynamic()`, defer non-critical JS, optimize images with `next/image` |
| **CSS not applying** | Element exists but no styles visible | Check CSS specificity, verify Tailwind build includes component path, inspect computed styles |
| **State not updating** | Component re-renders but state doesn't change | Verify state setter is called (add console.log), check for stale closures, ensure dependencies in useEffect/useCallback |

### 2.3 Systematic Debugging Steps
1. **Isolate the bug**: Does it occur in a single component, feature, or globally?
2. **Check recent changes**: Did this break after a recent commit? Use git diff
3. **Inspect data flow**: Trace data from source (API, database) through components to UI
4. **Test in isolation**: Create a minimal reproduction in Storybook or a test page
5. **Check logs**: Server logs, API logs, build logs for hints
6. **Search docs**: Next.js docs, Vercel deploy logs, library release notes

---

## 3. Performance Optimization Workflow

### 3.1 Identify Performance Bottlenecks
- [ ] Run Lighthouse audit (DevTools → Lighthouse)
- [ ] Check Core Web Vitals in Next.js Vercel dashboard
- [ ] Profile with React DevTools Profiler: identify unnecessary re-renders
- [ ] Use Chrome DevTools Performance tab to trace long tasks
- [ ] Analyze bundle size with `next/bundle-analyzer`

### 3.2 Common Optimizations

| Area | Metric | Actions |
|------|--------|---------|
| **Images** | LCP (Largest Contentful Paint) | Use `next/image`, set explicit width/height, lazy load below-fold images |
| **JavaScript** | INP (Interaction to Next Paint) | Code split with `dynamic()`, defer non-critical JS, use web workers for heavy computation |
| **CSS** | CLS (Cumulative Layout Shift) | Reserve space for dynamic content, avoid @import, use `font-display: swap` |
| **Fonts** | FCP (First Contentful Paint) | Self-host fonts, use `font-display: swap`, subset fonts to needed characters |
| **API Calls** | TTFB (Time to First Byte) | Use incremental static regeneration (ISR), cache on CDN, batch API calls |

### 3.3 Implementation Checklist
- [ ] Enable Static Generation where possible (`.next/` cache)
- [ ] Use Incremental Static Regeneration (ISR) for semi-dynamic pages: `revalidate: 60`
- [ ] Implement proper caching headers in `next.config.js`
- [ ] Compress images and use modern formats (WebP with fallback)
- [ ] Minify CSS/JS (automatic in production)
- [ ] Remove unused packages: audit with `npm audit`
- [ ] Monitor performance in production (Vercel Insights, Web Vitals)

---

## 4. Code Review Checklist

### 4.1 Pre-Review Checklist (Author)
- [ ] Code passes linting (`npm run lint`)
- [ ] Tests pass (`npm run test`)
- [ ] No console.logs or debug code left
- [ ] TypeScript strict mode enabled, no `any` types without justification
- [ ] No security vulnerabilities: validate user input, sanitize output
- [ ] Accessibility: keyboard navigation, ARIA labels, color contrast

### 4.2 Review Criteria (Reviewer)

#### Functionality
- [ ] Does the code solve the stated problem?
- [ ] Are edge cases handled (null, empty, large datasets)?
- [ ] Error handling: does it fail gracefully?
- [ ] No breaking changes to existing APIs

#### Code Quality
- [ ] Is it readable? Variable/function names are clear
- [ ] Is it DRY? No copy-paste code; reuse utilities
- [ ] Is it testable? Logic is separated from UI
- [ ] Performance: unnecessary re-renders, API calls, or bundle bloat?

#### Security & Best Practices
- [ ] No hardcoded secrets, keys, or credentials
- [ ] API endpoints properly authenticated/authorized
- [ ] Input validation: user data is sanitized
- [ ] Dependencies: are they maintained and trustworthy?

#### TypeScript & Types
- [ ] Types are accurate and specific (not `any`)
- [ ] Props, state, and returns are typed
- [ ] Interfaces/types follow naming conventions (PascalCase with `I` prefix or Type suffix)

#### Testing
- [ ] Tests cover happy path and edge cases
- [ ] Test names are descriptive
- [ ] Snapshot tests are intentional (not bloated)

### 4.3 Common Review Comments & Patterns
- **Naming**: "This variable name doesn't convey purpose. Consider `isLoadingUserData` instead of `flag`."
- **Duplication**: "This logic appears in [file1] and [file2]. Consider extracting to a shared utility."
- **Performance**: "This component re-renders on every parent update. Consider useCallback or memoization."
- **Security**: "User input isn't validated here. Add input sanitization."
- **Types**: "This function accepts `any`. What types should it accept? Consider generic types."

---

## 5. Frontend Best Practices & Standards

### 5.1 Project Structure (Next.js App Router)
```
src/
├── app/
│   ├── (layout)           # Shared layout routes
│   ├── page.tsx           # Home page
│   ├── api/               # API routes
│   └── [dynamic]/         # Dynamic routes
├── components/
│   ├── ui/                # Reusable UI components (buttons, modals, etc.)
│   ├── layout/            # Layout components (header, sidebar, etc.)
│   └── features/          # Feature-specific components
├── lib/
│   ├── api.ts             # API client utilities
│   ├── utils.ts           # Generic utilities
│   └── constants.ts       # App-wide constants
├── hooks/
│   ├── useXxx.ts          # Custom hooks
│   └── useApi.ts          # Data fetching hooks
├── types/
│   └── index.ts           # TypeScript types and interfaces
├── styles/
│   └── globals.css        # Global styles and Tailwind
└── public/                # Static assets
```

### 5.2 TypeScript Standards
- [ ] Enable `strict: true` in `tsconfig.json`
- [ ] Use specific types; avoid `any`, `object`, `Function`
- [ ] Define types in `/types` folder; keep them organized
- [ ] Extend types at component level if needed for clarity
- [ ] Use discriminated unions for state management

### 5.3 Component Best Practices
- [ ] Keep components small and focused (single responsibility)
- [ ] Separate container (logic) from presentational (UI) components
- [ ] Use custom hooks for reusable logic: `useQuery`, `useFetch`, `useLocalStorage`
- [ ] Memoize expensive components: `React.memo()` (with caution; profile first)
- [ ] Avoid lifting state too high; keep state closest to where it's used

### 5.4 Styling Best Practices
- [ ] Use Tailwind CSS classes for consistency
- [ ] Define spacing, colors, fonts in Tailwind config
- [ ] Avoid magic numbers; use design tokens
- [ ] Test responsive design at breakpoints: `sm`, `md`, `lg`, `xl`
- [ ] Use `clsx()` or `classnames()` for conditional classes

### 5.5 API & Data Fetching
- [ ] Use `next/fetch` with caching: `fetch(url, { cache: 'force-cache' })`
- [ ] Implement error handling for all API calls
- [ ] Use React Query or SWR for client-side data fetching
- [ ] Never fetch sensitive data on the client; use server components
- [ ] Validate API responses against types

### 5.6 Security
- [ ] Keep dependencies up to date: `npm audit`, `npm update`
- [ ] Sanitize user input: use libraries like `DOMPurify` for HTML
- [ ] Use environment variables for secrets (`.env.local`, never commit)
- [ ] Validate data on both client and server
- [ ] Use HTTPS only in production
- [ ] Set security headers in `next.config.js`

### 5.7 Accessibility (a11y)
- [ ] Semantic HTML: use `<button>`, `<nav>`, `<main>`, `<section>`
- [ ] ARIA labels for non-semantic components: `aria-label`, `aria-describedby`
- [ ] Keyboard navigation: Tab order, focus visible, Escape to close
- [ ] Color contrast: 4.5:1 for text (WCAG AA)
- [ ] Test with screen readers: NVDA (Windows) or VoiceOver (Mac)
- [ ] Test with `axe DevTools` browser extension

---

## 6. Quick Decision Trees

### When should I use `getStaticProps` vs `getServerSideProps` vs client-side fetch?
```
Is the data static (doesn't change)?
├─ YES → Use getStaticProps (builds at build time, cached on CDN)
└─ NO → Does the data change less than every request?
    ├─ YES → Use Incremental Static Regeneration (ISR) with revalidate
    └─ NO → Does the user need personalized data?
        ├─ YES → Use getServerSideProps or fetch in client component
        └─ NO → Use getServerSideProps for SEO, fetch on client for UX
```

### When should I create a custom hook vs a utility function?
```
Does this logic interact with React state, context, or lifecycle?
├─ YES → Create a custom hook (useXxx)
└─ NO → Create a utility function
```

### When should I use `React.memo()` vs `useMemo()` vs `useCallback()`?
```
Component re-renders excessively?
├─ YES → Profile with DevTools Profiler first
    ├─ Props cause re-renders → Use React.memo() on child
    ├─ Expensive computation → Use useMemo()
    └─ Callback dependencies → Use useCallback()
└─ NO → Don't optimize prematurely
```

---

## 7. Try This Skill With

- `/frontend create a new reusable button component with Tailwind styling`
- `/frontend debug this hydration mismatch error`
- `/frontend review this component for performance issues`
- `/frontend optimize the Lighthouse score for this page`
- `/frontend set up the project structure for scalable component development`

---

## See Also

Related customizations to create or refine:
- `.github/instructions/component-guidelines.instructions.md` — Apply specific component patterns across the project
- `.github/instructions/testing.instructions.md` — Unit/integration testing standards
- `.github/hooks/pre-commit-lint.json` — Auto-lint and format on commit
