# Finance App

A modern React application for managing personal finances with transaction tracking, spending analysis, and financial insights.

## Features

- 📊 **Balance Tracking**: View your account balance over time with trend visualization
- 💰 **Income & Expense Tracking**: Manage transactions with categories and dates
- 📈 **Spending Breakdown**: Analyze expenses by category with pie chart visualization
- 💡 **Financial Insights**: Get personalized financial tips and metrics
- 👥 **Role-based Access**: Switch between Viewer and Admin modes
- 🎨 **Modern UI**: Built with Tailwind CSS for a clean, responsive design

## Getting Started

### Installation

1. Navigate to the finance folder:
```bash
cd finance
```

2. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── dashboard/          # Dashboard components
│   │   ├── balance-trend-chart.jsx
│   │   ├── dashboard-header.jsx
│   │   ├── insights-section.jsx
│   │   ├── spending-breakdown-chart.jsx
│   │   ├── summary-cards.jsx
│   │   ├── transaction-modal.jsx
│   │   └── transactions-section.jsx
│   └── ui/                 # Reusable UI components
├── contexts/
│   └── finance-context.jsx # Finance state management
├── App.jsx
├── main.jsx
└── index.css
```

## Key Features

### Dashboard Components

- **Balance Trend Chart**: Visualizes your balance history over time
- **Summary Cards**: Displays current balance, income, expenses, and savings
- **Spending Breakdown**: Shows expense distribution by category
- **Insights Section**: Provides financial metrics and personalized tips
- **Transactions Section**: Lists all transactions with search and filter options

### Role-Based Access

- **Viewer Mode**: Read-only access to financial data
- **Admin Mode**: Full access to add, edit, and delete transactions

## Technologies

- React 19
- Vite
- Tailwind CSS
- Recharts for data visualization
- Lucide React for icons

## Mock Data

The app comes with sample transactions to help you get started. You can edit, delete, or add new transactions directly in the app.

## Customization

To add more categories, edit `src/contexts/finance-context.jsx` and `src/components/dashboard/transaction-modal.jsx`

## License

MIT
