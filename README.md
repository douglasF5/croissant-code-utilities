# Croissant Code Utilities & Playground

## Table of contents
* [Directories structure](#directories-structure)

## Directories structure
- `/lib-*`
  - It represents a library and groups module diretories and module groups
  - It may have a `README.md` file for documentation
- `/module-group`
  - It groups module diretories
  - It may have a `README.md` file for documentation
- `/module`
  - It contains source code, tests, and documentation
  - Source code typically lives in a single file, but it's ok to have multiple files for better organization
  - Tests are optional for modules that only export types, constants, or trivial code
```
.
├── /lib-typescript (Library directory)
│   ├── README.md (Library documentation)
│   ├── /array (Module group)
│   │   ├── README.md (Group documentation)
│   │   ├── /chunk-array
│   │   ├── /map-array-slice
│   │   └── ...
│   ├── /result (Module directory)
│   │   ├── README.md (Module documentation)
│   │   ├── result.ts
│   │   └── result.test.ts
│   └── ...
├── /lib-react
└── ...
```

## Module documentation
- Mdule properties
  - name
  - description
    - briefly describe what the module offers
  - status
    - draft
      - source code is in progress, unstable, or missing tests
    - stable
      - source code is complete, tested, and available for use
      - conditions and recommendations may apply
    - sunset
      - it's no longer recommended to import from the module
      - current imports are temporarily kept until full deprecation for compatibility
    - review
      - a bug has been discovered and it's being investigated to get fixed
    - deprecated
      - code from the module is not supposed to be used
      - module directory is archived
      - source code is unreacheable (not exported) and available only for reference
- Module metadata
  - Parts: source code, tests, documentation
  - Status:
    - complete
    - review
    - unavailable – won't be added
    - todo – will be added
    - draft – in progress, partially available
  - Dependencies:
    - internal, external, none, internal/external
- Other sections
  - Usage
  - Dependencies

---

## What is
A personal collection of TypeScript/JavaScript utilities, patterns, types, React utilities, and experiments.

This project exists primarily for **learning, practicing, and exploring software development concepts**. Some utilities may eventually be useful in production projects, but production-readiness is not the primary goal.

The repository is also a place to:

- collect useful code developed while learning or working
- experiment with different implementations and approaches
- compare patterns and APIs
- write tests and use them as a way to better understand the code
- keep small utilities organized and reusable
- provide a local React playground for trying things interactively

---

## Project Philosophy

This is closer to a **code laboratory** than an application.

The goal is not to build one cohesive product. Instead, the repository contains a collection of relatively independent pieces of code that can be studied, tested, modified, and reused.

A few principles guide the organization:

### Utilities should have clear identities

Code is primarily organized around **what a utility is**, rather than when or why it was created.

For example, an emitter belongs with other emitter-related code even if one implementation was written months before another.

### Learning is a first-class concern

Not every implementation needs to be the shortest, fastest, or most production-ready solution.

An implementation may exist because it demonstrates:

- a particular TypeScript technique
- a JavaScript language feature
- a React API
- an architectural pattern
- an alternative approach to solving a problem
- an idea that is worth experimenting with

### Keep core code independent

The core utility layer should remain independent from React whenever possible.

React-specific utilities belong in the React portion of the repository, while the core layer should be usable from ordinary TypeScript/JavaScript or Node.js code.

### Prefer small, composable primitives

Many utilities in this repository are intentionally small:

- functions
- classes
- types
- hooks
- state primitives
- data transformations
- other focused building blocks

The intention is to understand these primitives deeply rather than hide them behind a large abstraction.

---

## Technology

The project currently uses:

- **TypeScript** — primary language
- **JavaScript** — where useful for language/runtime experiments
- **React** — interactive playground and React-specific utilities
- **Vite** — development server and application tooling
- **Vitest** — unit testing
- **React Testing Library** — testing React components and behavior

The project is intentionally centered around TypeScript/JavaScript rather than a large framework stack.

---

## Repository Structure

The repository is organized approximately like this:

```text
.
├── src/
│   └── lib/
│       ├── core/
│       ├── react/
│       └── dom/
│
├── playground/
│
├── experiments/
│
├── archive/
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

The exact contents will evolve as the collection grows.

### `src/lib/`

The main collection of reusable code.

The `lib` directory is divided primarily by **environment/dependency**, rather than by the history of the code.

#### `src/lib/core/`

Framework-independent utilities.

This is where code should go when it can work without React or browser-specific APIs.

Examples include:

```text
core/
├── emitter/
├── collections/
├── types/
├── functions/
└── ...
```

Core utilities should avoid unnecessary dependencies on React, the DOM, or the Vite application.

They should ideally be usable from ordinary TypeScript or Node.js code.

#### `src/lib/react/`

React-specific utilities.

Examples include:

- React hooks
- React state primitives
- React integrations for core utilities
- components used to demonstrate utilities

For example, a generic store may live in `core/`, while a React hook that subscribes to that store belongs in `react/`.

#### `src/lib/dom/`

Browser/DOM-specific utilities.

This provides a place for utilities that require browser APIs but aren't inherently React-specific.

---

## Utility Organization

Utilities generally live in their own directories.

For example:

```text
src/lib/core/emitter/
├── emitter.ts
├── emitter.test.ts
└── index.ts
```

The `index.ts` file acts as the public entry point for the utility.

This makes it possible to keep the implementation internally organized without forcing consumers to know its internal file structure.

For example:

```ts
import { Emitter } from "./emitter";
```

can be exposed through:

```ts
export { Emitter } from "./emitter";
```

in `index.ts`.

### Related implementations

When a utility has multiple meaningful implementations, those implementations can live together.

For example:

```text
some-utility/
├── implementations/
│   ├── implementation-a.ts
│   └── implementation-b.ts
├── some-utility.test.ts
└── index.ts
```

Alternative implementations are useful when the purpose is to learn or compare different approaches.

Versioned implementations such as `v1` and `v2` should only be used when the versions represent a meaningful evolution of the idea.

---

## Tests

Tests live close to the code they test.

For example:

```text
emitter/
├── emitter.ts
├── emitter.test.ts
└── index.ts
```

This keeps the implementation and its behavioral specification together.

Testing serves two purposes in this project:

1. **Confidence** — making sure utilities behave correctly.
2. **Learning** — using tests to understand APIs, edge cases, and expected behavior.

Not every piece of experimental code needs extensive test coverage. Experimental code can exist specifically to explore an idea.

For unit-level TypeScript/JavaScript code, the project uses **Vitest**.

For React code, **React Testing Library** is used together with Vitest.

The important distinction is that these are not two competing testing systems:

- Vitest provides the test runner and assertion/mocking infrastructure.
- React Testing Library provides React-specific tools for rendering components and interacting with them.

---

## Playground

The React/Vite application acts as the project's **interactive playground**.

The playground is useful when a utility is easier to understand by seeing it in action.

For example, a utility can have:

```text
src/lib/
    ↓
implementation
    ↓
tests
    ↓
playground
```

The tests verify behavior, while the playground provides a visual or interactive environment for experimentation.

The playground is therefore not necessarily the place where the utility itself lives.

Instead, it consumes utilities from `src/lib`.

This keeps the reusable code separate from the UI used to explore it.

---

## Experiments

The `experiments/` area is for ideas that don't yet have a clear place in the reusable library.

An experiment might be:

- an unfinished implementation
- a proof of concept
- an exploration of an API
- a comparison between approaches
- code written primarily to understand a concept

Experiments do not need to meet the same organizational standards as the main library.

If an experiment eventually becomes a useful, well-defined utility, it can be moved into `src/lib/`.

---

## Archive

`archive/` contains code that is no longer part of the active collection but is still worth keeping.

This is preferable to forcing obsolete experiments into the active library simply because they were once useful.

Archived code is not expected to remain maintained.

---

## Running the Project

This repository is a Vite application, so the normal development workflow is:

```bash
npm install
npm run dev
```

Then open the local development URL printed by Vite.

### Build

To create a production build:

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run tests

```bash
npm run test
```

For a single test run rather than watch mode:

```bash
npm run test -- --run
```

The exact package-manager commands may change if the project standardizes on another package manager.

---

## Adding a New Utility

When creating a new utility, start by asking:

> **What is this thing?**

rather than:

> **When did I create it?**

For example, a new event emitter should belong with the emitter utility rather than in a generic `utils/` directory.

A typical process is:

1. Create a focused directory for the utility.
2. Put the implementation there.
3. Add an `index.ts` entry point when appropriate.
4. Add tests alongside the implementation.
5. Add a playground example if interactive exploration is useful.
6. Move it to `experiments/` instead if the idea is still too experimental.

Example:

```text
src/lib/core/emitter/
├── emitter.ts
├── emitter.test.ts
└── index.ts
```

---

## What Does Not Belong Here?

The repository should avoid becoming a dumping ground for arbitrary code.

Code generally doesn't belong in the library simply because it is "useful."

In particular, avoid creating a giant:

```text
src/utils/
```

directory containing unrelated functions.

Instead, utilities should have enough identity and organization that someone can understand what each piece is for.

Likewise, temporary experiments don't need to be artificially polished into library code. They can remain experiments until they have earned a more permanent place.

---

## Relationship Between the Pieces

The overall architecture can be thought of as:

```text
                    ┌──────────────────┐
                    │    Playground    │
                    │   React + Vite   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   React Utils    │
                    │  src/lib/react   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   Core Utils     │
                    │  src/lib/core    │
                    └──────────────────┘

                    ┌──────────────────┐
                    │   DOM Utilities  │
                    │  src/lib/dom     │
                    └──────────────────┘


        ┌─────────────────┐       ┌─────────────────┐
        │   Experiments   │       │     Archive     │
        └─────────────────┘       └─────────────────┘
```

The important boundary is between **reusable code** and **the environment used to explore it**.

React and Vite provide the playground, but they shouldn't become requirements for utilities that don't actually need them.

---

## Project Status

This is an evolving personal project.

The structure is intentionally allowed to change as the collection grows and as better approaches are discovered.

The goal is not to design the perfect architecture up front.

The goal is to build a structure that makes it easy to:

**learn → experiment → test → refine → organize → reuse**

without turning a collection of small ideas into an unnecessarily complicated system.
