# FinanceIQ — Smart Money Tracker

A clean, interactive personal finance dashboard built for the frontend evaluation assignment.

## 🚀 Live Features

### 1. Dashboard Overview
- **4 Summary Cards** — Total Balance, Monthly Income, Monthly Expenses, Savings Rate (with month-over-month % delta)
- **Balance Trend Chart** — Area chart showing last 6 months of income vs expenses
- **Spending Breakdown** — Donut chart by category

### 2. Transactions Section
- 70+ realistic mock transactions across 6 months
- **Search** by description or category
- **Filter** by category, type (income/expense), date range
- **Sort** by date, amount, or category (asc/desc)
- **CSV Export** — download filtered transactions
- **Empty state** with helpful message when no results match

### 3. Role-Based UI (RBAC)
| Feature | Viewer | Admin |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |

Switch roles via the **dropdown in the header** — no login required.

### 4. Insights Section
- Highest spending category with relative bar chart
- Month-over-month income & expense comparison
- Smart financial observations & tips
- 6-month grouped bar chart (income vs expense)

### 5. State Management
- **React Context + useReducer** — single source of truth
- **localStorage persistence** — state survives page refresh
- Actions: `SET_ROLE`, `TOGGLE_THEME`, `SET_PAGE`, `SET_FILTER`, `RESET_FILTERS`, `ADD_TRANSACTION`, `EDIT_TRANSACTION`, `DELETE_TRANSACTION`

### 6. UI / UX
- 🌙 **Dark / Light mode** toggle (persisted)
- 📱 **Fully responsive** — sidebar collapses on mobile
- ♿ **Accessible** — semantic HTML5, ARIA labels, keyboard navigable
- 🎨 **CSS custom properties** — full theme switching without JS
- ⚡ **8-px grid system** throughout
- 🎭 `prefers-reduced-motion` respected for all animations

## 🛠 Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🧱 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Styling | Vanilla CSS (CSS custom properties) |
| Charts | Recharts |
| Icons | Lucide React |
| State | React Context + useReducer |
| Persistence | localStorage |

## 📁 Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state, reducer, selectors
├── data/
│   └── mockData.js          # 70+ mock transactions + constants
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   └── Header.jsx
│   ├── dashboard/
│   │   ├── SummaryCards.jsx
│   │   ├── BalanceTrendChart.jsx
│   │   └── SpendingBreakdown.jsx
│   ├── transactions/
│   │   ├── TransactionList.jsx
│   │   ├── TransactionFilters.jsx
│   │   └── AddTransactionModal.jsx
│   └── insights/
│       └── InsightsPanel.jsx
└── pages/
    ├── Dashboard.jsx
    ├── Transactions.jsx
    └── Insights.jsx
```

## 💡 Design Decisions

- **No router** — single-page with state-driven navigation keeps the bundle tiny and avoids URL complexity for a dashboard
- **useReducer over Redux** — the app state is cohesive enough that a context + reducer handles everything cleanly without extra dependencies
- **Recharts** — lightweight, composable, and plays nicely with React's render model
- **Vanilla CSS** — gives full control, avoids utility-class clutter, and demonstrates CSS proficiency

## 📊 Sample Data

70+ transactions spanning Jan–Jun 2025 across categories: Salary, Freelance, Food & Dining, Transportation, Shopping, Entertainment, Health & Fitness, Bills & Utilities, Travel, Education, Investment.

## 🛠 Technical Decisions and Trade-offs

- **Framework**: Chose **React 19** with **Vite** for a fast development experience and modern features like improved hydration and smaller bundle sizes.
- **State Management**: Opted for **React Context API with `useReducer`** instead of heavier libraries like Redux. This was a trade-off for simplicity and lower bundle size, given that the application state is manageable within a single context.
- **Styling**: Used **Vanilla CSS with CSS Variables** and a custom **8px grid system**. This allows for maximum control over aesthetics, easy theme switching (dark/light mode), and lightweight styling without the overhead of Tailwind or CSS-in-JS.
- **Data Visualization**: Integrated **Recharts** for its declarative nature and seamless integration with React, providing responsive and interactive charts.
- **Persistence**: Implemented **LocalStorage persistence** for the application state (transactions, filters, theme) to ensure a consistent user experience across sessions.
- **Accessibility**: Focused on **semantic HTML5** and **reduced-motion** support for animations.
