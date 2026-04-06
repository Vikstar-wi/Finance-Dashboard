# React + Vite

# Finance Dashboard

> React 18 · Vite · Tailwind CSS v4 · Recharts · Context API

A client-side personal finance tracking web app. View income, expenses, savings, and spending patterns through charts, tables, and smart insights. Design inspired by TradingView's clean, data-dense aesthetic with dark/light theme support.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Setup Instructions](#3-setup-instructions)
4. [Folder Structure](#4-folder-structure)
5. [Architecture & Approach](#5-architecture--approach)
6. [Feature Explanation](#6-feature-explanation)
7. [Role-Based UI](#7-role-based-ui)
8. [Modal System](#8-modal-system)
9. [Data & Helper Functions](#9-data--helper-functions)
10. [Key React Concepts Used](#10-key-react-concepts-used)

---

## 1. Project Overview

Finance Dashboard is a client-side personal finance tracking web application built with React 18. It lets users view their income, expenses, savings, and spending patterns through charts, tables, and smart insights.

This project is built for portfolio and interview purposes and demonstrates:

- React component architecture and file organisation
- Global state management using the Context API
- Data persistence with localStorage
- Recharts for interactive data visualisation
- Role-based UI (Admin vs Viewer)
- Tailwind CSS v4 utility-first styling

---

## 2. Tech Stack

| Tool / Library | Purpose |
|---|---|
| React 18 | UI framework — components, hooks, state |
| Vite 5 | Dev server and production bundler |
| Tailwind CSS v4 | Utility-first styling, dark mode support |
| Recharts 2 | Area, Bar, and Pie/Donut charts |
| Lucide React | Icon library (clean SVG icons) |
| Context API | Global state shared across all components |
| localStorage | Browser storage for data persistence |
| IBM Plex Sans | Primary UI font (loaded from Google Fonts) |
| IBM Plex Mono | Monospace font for numbers and dates |

---

## 3. Setup Instructions

### Step 1 — Create a new Vite React project

```bash
npm create vite@latest finance-dashboard -- --template react
cd finance-dashboard
```

### Step 2 — Install React dependencies

```bash
npm install
```

### Step 3 — Install Recharts and icons

```bash
npm install recharts lucide-react
```

### Step 4 — Install Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

### Step 5 — Delete files you don't need

```bash
# Windows
del src\App.css
del src\assets\react.svg

# Mac / Linux
rm src/App.css
rm src/assets/react.svg
```

### Step 6 — Copy all project files into src/

Replace the existing `App.jsx`, `main.jsx`, and `index.css` with the files from the project zip. Copy all folders (`data`, `utils`, `context`, `layout`, `components`, `pages`) into the `src/` directory.

### Step 7 — Run the development server

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 4. Folder Structure

```
finance-dashboard/
│
├── index.html                        Entry point — loads app and Google Fonts
├── vite.config.js                    Registers React + Tailwind v4 plugins
├── package.json                      All project dependencies
│
└── src/
    ├── main.jsx                      Mounts <App /> into the root div
    ├── App.jsx                       Root — wraps app in Provider, renders layout
    ├── index.css                     One line: @import "tailwindcss"
    │
    ├── data/
    │   └── transactions.js           Seed data, category colours, categories list
    │
    ├── utils/
    │   └── helpers.js                Pure JS functions for formatting & calculations
    │
    ├── context/
    │   └── AppContext.jsx            Brain of the app — all global state and actions
    │
    ├── layout/
    │   └── Topbar.jsx                Navigation bar — tabs, role selector, theme toggle
    │
    ├── components/
    │   ├── StatCard.jsx              Reusable metric card (label + value + trend)
    │   ├── TransactionModal.jsx      Add / Edit transaction form popup
    │   └── SavingsTargetModal.jsx    Set savings % target popup
    │
    └── pages/
        ├── Overview.jsx              Dashboard home — stat cards, charts, savings progress
        ├── Transactions.jsx          Transactions table with filters, sort, search
        └── Insights.jsx              Category breakdown, monthly summary, observations
```

---

## 5. Architecture & Approach

### Overall Approach

The app follows a clean separation of concerns:

- **Data layer** — `src/data/` holds static seed data. `src/utils/` holds pure calculation functions with no React dependency.
- **State layer** — `src/context/AppContext.jsx` is the single source of truth. All state lives here. No prop drilling anywhere.
- **UI layer** — components and pages only read from context via `useApp()`. They do not manage business logic.

### How Data Flows

```
AppContext (single source of truth)
    │
    ├── stores:  transactions, savingsTarget, role, isDark, activeTab
    ├── derives: totals, monthlyData, categoryData, savingsRate
    └── actions: addTransaction, editTransaction, deleteTransaction
          │
          ▼
    useApp()  ←── called by any component, no prop drilling needed
          │
          ├── Topbar.jsx          reads activeTab, role, isDark
          ├── Overview.jsx        reads totals, charts data, savingsRate
          ├── Transactions.jsx    reads transactions + calls add/edit/delete
          └── Insights.jsx        reads everything + savingsTarget
```

### localStorage Persistence

Two values are persisted to the browser's localStorage:

| Key | What it stores |
|---|---|
| `fd_transactions` | Full JSON array of all transactions |
| `fd_savings_target` | Savings target number e.g. `20` |

On first visit, seed data is immediately written to localStorage so the key is never empty. On every change, a `useEffect` saves the updated data automatically. On page load, the app reads from localStorage first and only falls back to seed data if nothing is found.

### Tailwind CSS v4 vs v3

| Setting | Tailwind v3 | Tailwind v4 (this project) |
|---|---|---|
| Config file | `tailwind.config.js` required | Not needed — delete it |
| PostCSS file | `postcss.config.js` required | Not needed — delete it |
| CSS import | `@tailwind base/components/utilities` | `@import "tailwindcss"` |
| Vite plugin | Not needed | `@tailwindcss/vite` in vite.config.js |
| Dark mode | Set in tailwind.config.js | Set via `@variant dark` in CSS |

---

## 6. Feature Explanation

### Overview Page

The main dashboard. Loads first when the app opens.

**Stat Cards**
Four cards showing Net Balance, Total Income, Total Expenses, and Savings Rate. Each has a label, large monospace number, and a trend line with a green up arrow (positive) or red down arrow (negative).

**Savings Target Progress Bar**
A full-width bar showing how close the actual savings rate is to the user-defined target. Green if on track, red if below target.

**Balance Trend Chart (Area Chart)**
Shows income, expenses, and net balance plotted across months using Recharts `AreaChart` with gradient fills. Custom tooltip shows formatted INR values on hover.

**Spending Breakdown (Donut Chart)**
A ring chart showing each category's share of total spending. A legend lists the top 6 categories with colour swatch and percentage.

**Monthly Comparison (Bar Chart)**
Grouped bar chart showing income (green) and expenses (red) side by side for each month.

---

### Transactions Page

A full data table with interactive controls.

**Toolbar**
- Search input — filters rows by description or category as you type
- Type dropdown — show All, Income only, or Expense only
- Category dropdown — filter to a specific category
- Row count — shows how many rows match current filters
- Add button — Admin only

**Table**
- Columns: Date, Description, Category, Type, Amount, Actions
- Click any column header to sort — click again to reverse
- Active sort column shows a blue chevron
- Category badges use the category colour
- Type badges are green (income) or red (expense)
- Amounts use monospace font with `+` or `−` prefix
- Edit and Delete icons in Actions column — Admin only

---

### Insights Page

**Set Target button** — top right of the page. Opens a modal to type any percentage or pick a quick preset (10%, 20%, 30%, 40%, 50%). Saved to localStorage immediately.

**Insight Stat Cards**
- Top Category — highest spending category and its total
- Savings Rate — actual rate vs target
- Avg Monthly Spend — average expense across all months
- Month-over-Month — % change in expenses between last two months

**Category Breakdown**
Every expense category with a coloured progress bar. Width = share of total spending.

**Monthly Summary**
Each month with income ↑ (green), expenses ↓ (red), and net balance. A coloured observation box gives plain-English advice — green if on target, red if below.

---

## 7. Role-Based UI

Switch role using the dropdown in the top-right of the navigation bar.

| Feature | Admin | Viewer |
|---|---|---|
| View all data and charts | ✅ | ✅ |
| Add new transaction | ✅ | ❌ |
| Edit existing transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |
| Set savings target | ✅ | ✅ |
| Toggle dark/light theme | ✅ | ✅ |

When Viewer is selected, a blue banner appears below the navbar saying **"Viewer Mode — read only access."** with a link to switch back to Admin.

---

## 8. Modal System

Both modals follow the same pattern:

```
1. State variable   — controls open / closed
2. Modal component  — the popup UI
3. Conditional render — {modal && <TransactionModal />}
```

### TransactionModal

The `modal` state in `Transactions.jsx` has three possible values:

```js
modal = null         // closed
modal = 'add'        // open — blank form (Add mode)
modal = { id, ... }  // open — pre-filled form (Edit mode)
```

The modal receives `transaction` as a prop:
- `null` → Add mode, blank form
- `{ id, description, ... }` → Edit mode, form pre-filled via `useEffect`

On save, `onSave(formData)` is called. The parent decides whether to call `addTransaction` or `editTransaction`.

### SavingsTargetModal

Simpler modal with a number input and five preset buttons. Calls `setSavingsTarget` from context directly, which triggers a `useEffect` that saves the new value to localStorage.

### Closing a Modal — 3 Ways

```
1. Click the ✕ button       → calls onClose()
2. Click the Cancel button  → calls onClose()
3. Click the dark backdrop  → checks e.target === e.currentTarget → calls onClose()
```

---

## 9. Data & Helper Functions

### src/data/transactions.js

| Export | Description |
|---|---|
| `CATEGORY_COLORS` | Object mapping category names to hex colour strings |
| `CATEGORIES` | Array of category name strings — used in dropdowns |
| `SEED_TRANSACTIONS` | 27 hardcoded transactions across Jan, Feb, Mar 2025 |

### src/utils/helpers.js

Pure JavaScript functions — no React, no hooks, fully testable in isolation.

| Function | What it does |
|---|---|
| `formatCurrency(n)` | `85000` → `₹85,000` using en-IN locale |
| `formatShort(n)` | `85000` → `₹85.0K` or `150000` → `₹1.5L` |
| `formatDate(dateStr)` | `"2025-01-05"` → `"05 Jan"` |
| `getTotals(transactions)` | Returns `{ income, expense, balance }` |
| `getMonthlyData(transactions)` | Groups by month, returns sorted array |
| `getCategoryData(transactions, colorMap)` | Groups expenses by category, sorted by value desc |

---

## 10. Key React Concepts Used

| Concept | Where used in this project |
|---|---|
| `useState` | Every file — local state like form fields, modal open/closed, filters |
| `useEffect` | AppContext — saves to localStorage; applies dark class to `<html>` |
| `useMemo` | AppContext — recalculates totals and chart data only when transactions change |
| `useContext` | `useApp()` hook — every component reads global state this way |
| `createContext` | AppContext.jsx — creates the context shared app-wide |
| Conditional rendering | `{modal && <TransactionModal />}` — show only when needed |
| Spread operator | `{ ...formData, id: Date.now() }` — copy object and add new field |
| Array methods | `filter`, `map`, `reduce`, `sort` used in helpers.js and Transactions.jsx |
| Ternary operator | `modal === 'add' ? null : modal` — inline if/else in JSX |

---

*Finance Dashboard — built with React 18, Vite, Tailwind CSS v4, Recharts*
