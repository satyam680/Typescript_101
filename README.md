# TypeScript 101

A step-by-step guide to setting up and understanding TypeScript. The examples in this repository use a modern Node.js TypeScript workflow.

## Learning roadmap

1. [Initialize the Node.js project](#1-initialize-the-nodejs-project)
2. [Initialize the TypeScript project](#2-initialize-the-typescript-project)
3. [Understand TypeScript basics](#3-understand-the-basics)
4. [Understand static and dynamic typing](#4-static-vs-dynamic-typing)
5. [Understand compile time and runtime](#5-compile-time-vs-runtime)
6. [Install Node.js, npm, and TypeScript](#6-install-nodejs-npm-and-typescript)
7. [Configure `tsc` and `tsconfig.json`](#7-configure-tsc-and-tsconfigjson)

---

## 1. Initialize the Node.js project

Create a new Node.js project and generate its `package.json` file:

```bash
npm init -y
```

The `-y` option answers yes to all prompts and uses the default package configuration.

## 2. Initialize the TypeScript project

Add a TypeScript configuration file to the project:

```bash
npx tsc --init
```

This creates `tsconfig.json` in the project root.

### Running TypeScript

Modern Node.js versions can run some TypeScript files directly:

```bash
node ./index.ts
```

You can also use `ts-node` when you need its additional runtime or tooling features:

```bash
npx ts-node ./index.ts
```

## 3. Understand the basics

TypeScript is a strongly typed superset of JavaScript:

- JavaScript is valid in a `.ts` file.
- TypeScript adds type annotations, interfaces, generics, enums, and other development features.
- The TypeScript compiler (`tsc`) checks source code and converts it to JavaScript.
- Browsers and Node.js run the generated JavaScript, not the original TypeScript annotations.

![TypeScript overview](./src/images/image1.png)

JavaScript determines variable types while the program is running. As a result, an incorrect type or argument may not be discovered until the relevant code executes.

TypeScript was created at Microsoft and released in 2012 to help JavaScript applications scale. It can detect mistakes before the application runs and provides editor features such as:

- Accurate autocomplete
- Safer refactoring and renaming
- Inline documentation
- Earlier error detection

### How it works

1. The compiler reads the `.ts` source files.
2. The type checker builds a model of the values and their types.
3. It reports type mismatches as editor diagnostics or compiler errors.
4. It removes type information and produces plain JavaScript.

Types exist only during development. They do not add runtime overhead to the generated JavaScript.

## 4. Static vs. dynamic typing

| Typing system | Check time | Examples |
| --- | --- | --- |
| Dynamic typing | While the program is running | JavaScript, Python |
| Static typing | While the source is being analyzed | TypeScript, Java, C# |

A type describes what kind of value a variable holds and which operations are allowed. For example, a number can support arithmetic, while a string can support text operations.

### Why VS Code shows the error immediately

Consider this code:

```ts
let age: number = 25;

age = "Satyam";
```

VS Code can underline `"Satyam"` before you build or execute the application. This is handled by the TypeScript Language Server working together with the type checker.

### The process behind the scenes

1. **You write TypeScript**

   ```ts
   let age: number = 25;
   age = "Satyam";
   ```

2. **The TypeScript Language Server (`tsserver`) analyzes the code**

   The language server runs in the background inside the editor.

3. **The type checker compares the values**

   It finds that a `string` was assigned to a variable declared as `number`.

4. **VS Code displays a diagnostic**

   The editor adds a red underline or other warning without executing the application.

### What the language server provides

- Type checking
- Autocomplete and IntelliSense
- Go to definition
- Find references
- Error detection
- Type information on hover

The language server continuously analyzes changed code and sends diagnostics to the editor. It does not execute the application while doing this.

## 5. Compile time vs. runtime

### Compile time

Compile time is when the compiler analyzes `.ts` files before the program runs.

### Runtime

Runtime is when the generated JavaScript executes in Node.js or in a browser.

These are two separate stages:

| Stage | Purpose |
| --- | --- |
| Compile time | Checks source code and generates JavaScript |
| Runtime | Executes JavaScript and handles real data |

![Compile-time and runtime overview](./src/images/image2.png)

### How annotations are removed

**TypeScript source:**

```ts
interface Product {
  id: number;
  title: string;
}

function show(product: Product): string {
  return product.title;
}
```

**Generated JavaScript:**

```js
function show(product) {
  return product.title;
}
```

After compilation, the `Product` interface no longer exists. You cannot use `Product` in runtime checks such as:

```ts
value instanceof Product
typeof value === "Product"
```

Both checks depend on runtime values or constructors, but neither an interface nor a type annotation exists at runtime.

### Trusting external data

TypeScript cannot execute application code or know values that arrive from a network, file, or form.

```ts
interface Product {
  id: number;
  title: string;
}

async function load(): Promise<Product> {
  const response = await fetch("/api/product/1");
  return (await response.json()) as Product;
}
```

The `as Product` assertion tells TypeScript to trust the response shape. It does not validate the response at runtime. For example, this response would still compile:

```json
{
  "id": "abc",
  "title": "Keyboard"
}
```

At runtime, however, `id` is a string instead of a number. Validate API responses, form values, configuration, and file data before treating it as typed application data. Libraries such as Zod can perform runtime validation.

### Key idea

> Compile time is what the compiler believes. Runtime is what the program does. Keep these two views in sync at system boundaries.

## 6. Install Node.js, npm, and TypeScript

### What they are

- **Node.js** runs JavaScript outside the browser.
- **npm** installs packages and command-line tools.
- **TypeScript** is an npm package that provides the `tsc` compiler.

Installing TypeScript per project is recommended because every project can use a known compiler version.

### Step 1: Install Node.js

Install a current Long-Term Support (LTS) version from [nodejs.org](https://nodejs.org/) or use a version manager such as `nvm`, `fnm`, or `volta`.

Verify the installation:

```bash
node --version
npm --version
```

Example output:

```text
v22.x
10.x
```

### Step 2: Install TypeScript locally

Use a local development dependency for each project:

```bash
npm install --save-dev typescript
npx tsc --version
```

### Installation options

| Installation style | Command | Recommended use |
| --- | --- | --- |
| Local | `npm install --save-dev typescript` | Every real project; keeps the version in `package.json` |
| Global | `npm install --global typescript` | Quick experiments; may cause version mismatches |

## 7. Configure `tsc` and `tsconfig.json`

### Purpose

`tsc` is the TypeScript compiler command. `tsconfig.json` tells `tsc`:

- Which files belong to the project
- How strict type checking should be
- Which JavaScript version should be generated
- Where compiled files should be written

A folder containing `tsconfig.json` is a TypeScript project.

Using a configuration avoids passing many command-line options every time you compile.

### Common `tsc` commands

| Command | Purpose |
| --- | --- |
| `npx tsc` | Compile using `tsconfig.json` |
| `npx tsc --noEmit` | Check types without writing JavaScript |
| `npx tsc --watch` | Recompile when source files change |
| `npx tsc --init` | Create a starter `tsconfig.json` |
| `npx tsc file.ts` | Compile one file and ignore `tsconfig.json` |
| `npx tsc --showConfig` | Print the resolved configuration |

### Starter configuration for Node.js

Create or update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "src",
    "outDir": "dist",
    "sourceMap": true,

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noEmitOnError": true,

    "types": ["node"],
    "skipLibCheck": true,
    "verbatimModuleSyntax": true
  },
  "include": ["src"]
}
```

Install Node.js type definitions when the project uses Node APIs:

```bash
npm install --save-dev @types/node
```

### Important configuration options

| Option | Meaning |
| --- | --- |
| `target` | JavaScript version emitted by the compiler. Use a target supported by the runtime. |
| `module` | Module format generated for imports and exports. `NodeNext` is suitable for Node.js projects. |
| `moduleResolution` | Rules used to resolve imports. Use `NodeNext` with Node.js's NodeNext module system. |
| `strict` | Enables strict type-checking options. Keep this enabled from the start of a project. |
| `noUncheckedIndexedAccess` | Treats array and object index lookups as possibly undefined. |
| `noImplicitOverride` | Requires `override` when replacing a base-class member. |
| `noEmitOnError` | Prevents JavaScript output when type errors exist. |
| `types` | Controls which global `@types/*` packages are loaded. Add `"node"` for Node.js APIs. |
| `lib` | Controls built-in APIs available to the compiler, such as `DOM` or `ES2022`. |
| `rootDir` | Directory that contains source files. |
| `outDir` | Directory that receives generated JavaScript and source maps. |
| `include` / `exclude` | Choose which files belong to the project. |
| `skipLibCheck` | Skips checking declaration files in dependencies. |
| `verbatimModuleSyntax` | Requires `import type` for type-only imports and preserves import/export syntax predictably. |

### How compilation works

When `npx tsc` runs, it:

1. Searches from the current folder for `tsconfig.json`.
2. Reads inherited configuration and project options.
3. Selects files using `include`, `exclude`, and `files`.
4. Runs the type checker.
5. Writes output to `outDir` when `noEmit` is not enabled.

Large repositories can use TypeScript project references to compile packages in the correct order. Configuration files can also inherit shared settings with `extends`.

> **Key idea:** Enable strict checking from the beginning. Adding strict checks to an existing project later is usually more difficult.
