# AGENTS.md

This document provides **meta-guidelines for AI coding agents** working in this repository.  
It does not restate product requirements. Instead, it defines how agents must operate, test, and deliver code in this project.

---

## 1. Workflow Discipline

- Work in **small, incremental steps**.  
- Each pull request should map to **one workflow stage** (e.g., “Scene Approval UI”, “Frame Gallery”, “Video Preview”).  
- Always create **passing code and tests** before progressing to the next stage.  
- If a step cannot be completed due to missing context, stop and document assumptions clearly.

---

## 2. Testing Requirements

- **Run all tests locally** before completing work:  
  - `npm run test` → unit/integration tests  
  - `npm run type-check` → TypeScript validation  
  - `npm run lint` → linting rules  

- Do not submit code with failing tests or lint errors.  
- When adding new components, add at least one **React Testing Library test** to cover:  
  - Render without crashing  
  - Basic user interaction (click, approve/deny)  
  - State updates  

---

## 3. Error Handling & Robustness

- Handle API calls with async/await and proper try/catch.  
- Always display **loading**, **success**, and **error** states in UI components.  
- If an API endpoint is unavailable, mock responses and document assumptions.  

---

## 4. Code Style & Conventions

- Follow existing **TypeScript** strict typing.  
- Use **functional components with hooks** only.  
- Use **Tailwind CSS** (or existing styling method in repo) for styling.  
- File naming:  
  - Components → `PascalCase.tsx`  
  - Hooks → `useSomething.ts`  
  - Tests → `ComponentName.test.tsx`  

---

## 5. PR & Commit Rules

- Commits must be **atomic** (one logical change).  
- Commit message convention:  
  - `feat(scene-flow): add SceneApproval component`  
  - `fix(api): correct error handling for text-to-image call`  
- PRs should include:  
  - What was added/changed  
  - Screenshots or GIFs of new UI behavior  
  - Test results  

---

## 6. Dependency Management

- Before adding dependencies:  
  - Check if an existing library in the repo can be reused.  
  - Prefer lightweight, actively maintained packages.  
  - Document why a new dependency is required.  

---

## 7. Continuous Improvement

- If you discover unclear or messy code:  
  - Refactor **only if related to your current task**.  
  - Add tests to cover the refactor.  
- Always leave the repo **cleaner than you found it**.  

---

## 8. Agent Behavior

- Do not guess silently. If unsure, **state assumptions in comments**.  
- Never push broken code.  
- Never skip tests.  
- Always return code that is **ready to merge**.  
