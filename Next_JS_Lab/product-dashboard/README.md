# Product Dashboard

Product Inventory application built with Next.js (App Router), TypeScript, Tailwind CSS and Axios.
The data comes from the NestJS Product Inventory API (Mid Lab Task 04).

## Run

1. Start PostgreSQL and the NestJS backend on port 4000, with CORS enabled for `http://localhost:3000`.
2. Check the values in `.env` (API address, student name and ID).
3. Start the dashboard:

```bash
npm install
npm run dev
```

For Lab 04 use a production build. The backend must be running **before** the build, because the SSG page loads its products at that moment.

```bash
npm run build
npm start
```

## Folders

| Folder                  | Content                                    |
| ----------------------- | ------------------------------------------ |
| `src/app`               | Pages and layout                           |
| `src/custom_components` | Reusable components                        |
| `src/lib/api.ts`        | Axios instance and error message functions |
| `src/types`             | TypeScript types                           |
| `screenshots`           | Mobile and desktop, light and dark mode    |

## Lab 02 answers

**Product created without `stock` and `isActive`:** the entity defaults are used, so `stock` is `0` and `isActive` is `true`.

**Which DTO rule causes each message?**

| Input          | Message                           | Rule            |
| -------------- | --------------------------------- | --------------- |
| Empty name     | `name should not be empty`        | `@IsNotEmpty()` |
| Negative price | `price must be a positive number` | `@IsPositive()` |
| Price of 0     | `price must be a positive number` | `@IsPositive()` |
| Negative stock | `stock must not be less than 0`   | `@Min(0)`       |

**PUT with only `{ price: 799.99 }`:** the backend answers 400 because `name` and `category` are required.

## Lab 04 answers

|                                | CSR                                 | SSR              | SSG                   |
| ------------------------------ | ----------------------------------- | ---------------- | --------------------- |
| Product names in View Source   | No, only "Loading..."               | Yes              | Yes                   |
| Who requests `/products`       | The browser                         | The server       | The server            |
| When                           | After the page opens                | On every request | During the build      |
| New product visible on refresh | Yes                                 | Yes              | No, needs a new build |
| Symbol in the build output     | `○` (only the empty page is static) | `ƒ` (Dynamic)    | `○` (Static)          |

**What does a search engine or a user with slow internet see first on a CSR page?** Only the heading and "Loading...". The products appear after the JavaScript has loaded and the API has answered.
