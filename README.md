# FinanceFlow – Personal Finance Dashboard

A clean, modern personal finance dashboard built with HTML, CSS, and vanilla JavaScript. Track your income and expenses, visualize spending patterns, and manage your budget — all from your browser.

🔗 **[Live Demo](https://yourusername.github.io/financeflow/)**

---

## Features

- **Dashboard** — Overview with summary cards, charts, and recent transactions
- **Add Transactions** — Record income or expenses with categories and dates
- **Search & Filter** — Find transactions by name, type, or category
- **Delete Transactions** — Remove any transaction with a single click
- **Charts** — Income vs Expenses bar chart and Expense by Category doughnut chart (powered by Chart.js)
- **Analytics** — Highest spending category, largest expense, average daily expense, and budget tracking with progress bar
- **Settings** — Change currency (INR/USD/EUR), monthly budget, and theme
- **Dark Mode** — Toggle between light and dark themes, persisted in localStorage
- **Responsive Design** — Works on desktop, laptop, tablet, and mobile
- **Toast Notifications** — Non-intrusive feedback for user actions
- **Export Data** — Download your transaction data as a JSON file
- **Sample Data** — Pre-loaded realistic transactions for demo purposes
- **GitHub Pages Ready** — No backend, no build tools, just open `index.html`

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure |
| CSS3 | Styling with CSS variables, grid, flexbox, animations |
| Vanilla JavaScript | All app logic, DOM manipulation, localStorage |
| [Chart.js](https://www.chartjs.org/) (CDN) | Bar and doughnut charts |
| [Inter Font](https://fonts.google.com/specimen/Inter) (Google Fonts) | Modern typography |
| localStorage | Persistent data storage |

---

## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/financeflow.git
   ```

2. **Navigate to the project folder**
   ```bash
   cd financeflow
   ```

3. **Open `index.html` in your browser**
   - Double-click `index.html`, or
   - Use a local server (e.g., VS Code Live Server extension)

   > No installation needed — the project uses only CDN links.

---

## How to Deploy on GitHub Pages

1. Push your code to a GitHub repository
2. Go to **Settings** → **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose the `main` branch and `/ (root)` folder
5. Click **Save**
6. Your site will be live at `https://yourusername.github.io/financeflow/`

---

## Project Structure

```
financeflow/
├── index.html      # Main HTML file
├── style.css       # All styling
├── script.js       # All JavaScript logic
└── README.md       # Project documentation
```

---

## License

This project is open source and available for educational use.