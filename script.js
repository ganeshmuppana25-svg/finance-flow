/* ==============================
   FinanceFlow – Main Script
   ============================== */

// ---------- Constants ----------
const STORAGE_KEY = 'financeFlowTransactions';
const SETTINGS_KEY = 'financeFlowSettings';

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Scholarship', 'Gift', 'Other'];
const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Education', 'Entertainment', 'Health', 'Other'];

const CATEGORY_ICONS = {
  Food: '🍔', Transport: '🚌', Shopping: '🛍️', Bills: '📄', Education: '📚',
  Entertainment: '🎮', Health: '💊', Other: '📋',
  Salary: '💼', Freelance: '💻', Scholarship: '🎓', Gift: '🎁'
};

const CATEGORY_COLORS = {
  Food: '#ef4444', Transport: '#3b82f6', Shopping: '#8b5cf6', Bills: '#f59e0b',
  Education: '#10b981', Entertainment: '#ec4899', Health: '#06b6d4', Other: '#6b7280'
};

const EXPENSE_CHART_COLORS = ['#ef4444', '#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ec4899', '#06b6d4', '#6b7280'];

// ---------- State ----------
let transactions = [];
let settings = { currency: 'INR', budget: 20000, theme: 'light' };
let currentSection = 'dashboard';
let incomeExpenseChart = null;
let categoryChart = null;

// ---------- DOM Ready ----------
document.addEventListener('DOMContentLoaded', init);

let dateTimeInterval = null;

function init() {
  loadSettings();
  loadTransactions();
  setupNavigation();
  setupTheme();
  setupModal();
  setupFilters();
  setupSettings();
  updateGreeting();
  updateDate();
  updateTime();
  startDateTimeInterval();
  updateAll();
  animateSummaryCards();
}

function startDateTimeInterval() {
  // Clear any existing interval
  if (dateTimeInterval) clearInterval(dateTimeInterval);
  // Update time every second, date/greeting every minute
  dateTimeInterval = setInterval(() => {
    updateTime();
  }, 1000);
  // Update date and greeting every minute (at :00 seconds)
  setInterval(() => {
    updateDate();
    updateGreeting();
  }, 60000);
}

// ---------- LocalStorage ----------

function loadTransactions() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    transactions = JSON.parse(data);
  } else {
    // Load sample data for demo
    transactions = getSampleData();
    saveTransactions();
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function loadSettings() {
  const data = localStorage.getItem(SETTINGS_KEY);
  if (data) {
    settings = { ...settings, ...JSON.parse(data) };
  }
  applyTheme(settings.theme);
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function getSampleData() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  return [
    { id: generateId(), type: 'income', description: 'Monthly Salary', amount: 25000, category: 'Salary', date: formatDate(new Date(year, month, 1)) },
    { id: generateId(), type: 'income', description: 'Freelance Project', amount: 5000, category: 'Freelance', date: formatDate(new Date(year, month, 5)) },
    { id: generateId(), type: 'expense', description: 'Groceries', amount: 1200, category: 'Food', date: formatDate(new Date(year, month, 3)) },
    { id: generateId(), type: 'expense', description: 'Bus Pass', amount: 600, category: 'Transport', date: formatDate(new Date(year, month, 4)) },
    { id: generateId(), type: 'expense', description: 'Restaurant Dinner', amount: 850, category: 'Food', date: formatDate(new Date(year, month, 7)) },
    { id: generateId(), type: 'expense', description: 'Online Course', amount: 1500, category: 'Education', date: formatDate(new Date(year, month, 8)) },
    { id: generateId(), type: 'expense', description: 'New Shoes', amount: 2000, category: 'Shopping', date: formatDate(new Date(year, month, 10)) },
    { id: generateId(), type: 'expense', description: 'Electricity Bill', amount: 950, category: 'Bills', date: formatDate(new Date(year, month, 6)) },
    { id: generateId(), type: 'expense', description: 'Movie Tickets', amount: 400, category: 'Entertainment', date: formatDate(new Date(year, month, 12)) },
    { id: generateId(), type: 'expense', description: 'Doctor Visit', amount: 700, category: 'Health', date: formatDate(new Date(year, month, 14)) },
    // Previous month data for chart
    { id: generateId(), type: 'income', description: 'Monthly Salary', amount: 25000, category: 'Salary', date: formatDate(new Date(year, month - 1, 1)) },
    { id: generateId(), type: 'expense', description: 'Rent', amount: 8000, category: 'Bills', date: formatDate(new Date(year, month - 1, 2)) },
    { id: generateId(), type: 'expense', description: 'Groceries', amount: 3500, category: 'Food', date: formatDate(new Date(year, month - 1, 5)) },
    { id: generateId(), type: 'expense', description: 'Transport', amount: 1200, category: 'Transport', date: formatDate(new Date(year, month - 1, 10)) },
  ];
}

// ---------- Utilities ----------

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatCurrency(amount) {
  const symbols = { INR: '₹', USD: '$', EUR: '€' };
  const sym = symbols[settings.currency] || '₹';
  return sym + Number(amount).toLocaleString('en-IN');
}

function getToday() {
  return new Date().toISOString().split('T')[0];
}

// ---------- Greeting & Date ----------

function updateGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Good morning';
  if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
  else if (hour >= 17 && hour < 21) greeting = 'Good evening';
  else if (hour >= 21) greeting = 'Good night';
  document.getElementById('greeting').textContent = greeting + ' 👋';
}

function updateDate() {
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  document.getElementById('currentDate').textContent = now.toLocaleDateString('en-IN', options);
}

function updateTime() {
  const now = new Date();
  const options = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
  document.getElementById('currentTime').textContent = now.toLocaleTimeString('en-IN', options);
}

// ---------- Navigation ----------

function setupNavigation() {
  // Sidebar nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.dataset.section);
    });
  });

  // Mobile nav
  document.querySelectorAll('.mobile-nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.dataset.section);
    });
  });

  // View all links
  document.querySelectorAll('.view-all-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.section);
    });
  });
}

function navigateTo(section) {
  currentSection = section;

  // Update sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('section-' + section);
  if (target) target.classList.add('active');

  // Update sidebar active
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector(`.nav-item[data-section="${section}"]`)?.classList.add('active');

  // Update mobile nav active
  document.querySelectorAll('.mobile-nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector(`.mobile-nav-item[data-section="${section}"]`)?.classList.add('active');

  // Refresh data for the section
  if (section === 'dashboard') updateAll();
  else if (section === 'transactions') renderAllTransactions();
  else if (section === 'analytics') updateAnalytics();
}

// ---------- Theme ----------

function setupTheme() {
  // Sidebar toggle
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    toggleTheme();
  });

  // Settings theme options
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
      settings.theme = btn.dataset.theme;
      applyTheme(settings.theme);
      updateThemeButtons();
      saveSettings();
    });
  });
}

function toggleTheme() {
  settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
  applyTheme(settings.theme);
  updateThemeButtons();
  saveSettings();
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeButtons();
  // Update charts if they exist
  if (incomeExpenseChart) updateCharts();
  if (categoryChart) updateCharts();
}

function updateThemeButtons() {
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === settings.theme);
  });
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (toggleBtn) {
    const span = toggleBtn.querySelector('span');
    if (span) span.textContent = settings.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
}

// ---------- Modal ----------

function setupModal() {
  const overlay = document.getElementById('modalOverlay');
  const openBtn1 = document.getElementById('openModalBtn');
  const openBtn2 = document.getElementById('openModalBtn2');
  const closeBtn = document.getElementById('modalClose');
  const cancelBtn = document.getElementById('modalCancel');
  const submitBtn = document.getElementById('modalSubmit');

  openBtn1.addEventListener('click', openModal);
  openBtn2.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  submitBtn.addEventListener('click', handleSubmit);

  // Type toggle
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateCategoryOptions(btn.dataset.type);
    });
  });

  // Set default date
  document.getElementById('txnDate').value = getToday();
}

function openModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.getElementById('txnDescription').focus();
  document.getElementById('formError').textContent = '';
  // Reset form
  document.getElementById('txnDescription').value = '';
  document.getElementById('txnAmount').value = '';
  document.getElementById('txnDate').value = getToday();
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.type-btn[data-type="expense"]').classList.add('active');
  updateCategoryOptions('expense');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

function updateCategoryOptions(type) {
  const select = document.getElementById('txnCategory');
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  select.innerHTML = '<option value="">Select category</option>';
  categories.forEach(cat => {
    select.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

function handleSubmit() {
  const type = document.querySelector('.type-btn.active').dataset.type;
  const description = document.getElementById('txnDescription').value.trim();
  const amount = parseFloat(document.getElementById('txnAmount').value);
  const category = document.getElementById('txnCategory').value;
  const date = document.getElementById('txnDate').value;

  // Validation
  const errorEl = document.getElementById('formError');
  if (!description) {
    errorEl.textContent = 'Please enter a description.';
    return;
  }
  if (!amount || amount <= 0) {
    errorEl.textContent = 'Please enter a valid amount greater than 0.';
    return;
  }
  if (!category) {
    errorEl.textContent = 'Please select a category.';
    return;
  }
  if (!date) {
    errorEl.textContent = 'Please select a date.';
    return;
  }

  errorEl.textContent = '';

  // Create transaction
  const txn = { id: generateId(), type, description, amount, category, date };
  transactions.push(txn);
  saveTransactions();

  closeModal();
  updateAll();
  showToast('Transaction added successfully', 'success');
}

// ---------- Filters & Search ----------

function setupFilters() {
  document.getElementById('searchInput').addEventListener('input', renderAllTransactions);
  document.getElementById('filterType').addEventListener('change', () => {
    updateFilterCategoryOptions();
    renderAllTransactions();
  });
  document.getElementById('filterCategory').addEventListener('change', renderAllTransactions);
}

function updateFilterCategoryOptions() {
  const typeFilter = document.getElementById('filterType').value;
  const select = document.getElementById('filterCategory');
  const currentVal = select.value;
  select.innerHTML = '<option value="all">All Categories</option>';

  let categories = [];
  if (typeFilter === 'income') categories = INCOME_CATEGORIES;
  else if (typeFilter === 'expense') categories = EXPENSE_CATEGORIES;
  else categories = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

  categories.forEach(cat => {
    select.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
  select.value = currentVal;
}

function getFilteredTransactions() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const typeFilter = document.getElementById('filterType').value;
  const catFilter = document.getElementById('filterCategory').value;

  return transactions.filter(txn => {
    const matchSearch = txn.description.toLowerCase().includes(search) || txn.category.toLowerCase().includes(search);
    const matchType = typeFilter === 'all' || txn.type === typeFilter;
    const matchCat = catFilter === 'all' || txn.category === catFilter;
    return matchSearch && matchType && matchCat;
  });
}

// ---------- Delete Transaction ----------

function deleteTransaction(id) {
  transactions = transactions.filter(txn => txn.id !== id);
  saveTransactions();
  updateAll();
  showToast('Transaction deleted', 'info');
}

// ---------- Update All ----------

function updateAll() {
  updateSummaryCards();
  updateCharts();
  renderRecentTransactions();
  updateAnalytics();
  updateFilterCategoryOptions();
}

// ---------- Summary Cards ----------

function updateSummaryCards() {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  document.getElementById('totalBalance').textContent = formatCurrency(balance);
  document.getElementById('totalIncome').textContent = formatCurrency(totalIncome);
  document.getElementById('totalExpenses').textContent = formatCurrency(totalExpense);
  document.getElementById('savingsRate').textContent = savingsRate + '%';
}

// ---------- Charts ----------

function updateCharts() {
  updateIncomeExpenseChart();
  updateCategoryChart();
}

function getMonthlyData() {
  const months = {};
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();

  // Last 6 months
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    months[key] = { label: monthNames[d.getMonth()], income: 0, expense: 0 };
  }

  transactions.forEach(txn => {
    const d = new Date(txn.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (months[key]) {
      if (txn.type === 'income') months[key].income += txn.amount;
      else months[key].expense += txn.amount;
    }
  });

  return Object.values(months);
}

function updateIncomeExpenseChart() {
  const data = getMonthlyData();
  const ctx = document.getElementById('incomeExpenseChart').getContext('2d');
  const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim();
  const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--border').trim();

  if (incomeExpenseChart) incomeExpenseChart.destroy();

  incomeExpenseChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(d => d.label),
      datasets: [
        {
          label: 'Income',
          data: data.map(d => d.income),
          backgroundColor: 'rgba(16, 185, 129, 0.8)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: 'Expenses',
          data: data.map(d => d.expense),
          backgroundColor: 'rgba(239, 68, 68, 0.8)',
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: textColor, usePointStyle: true, padding: 16 } }
      },
      scales: {
        x: { ticks: { color: textColor }, grid: { display: false } },
        y: { ticks: { color: textColor }, grid: { color: gridColor } }
      }
    }
  });
}

function updateCategoryChart() {
  const expenses = transactions.filter(t => t.type === 'expense');
  const catTotals = {};
  expenses.forEach(t => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });

  const labels = Object.keys(catTotals);
  const values = Object.values(catTotals);
  const colors = labels.map((_, i) => EXPENSE_CHART_COLORS[i % EXPENSE_CHART_COLORS.length]);
  const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim();
  // Canvas can't use CSS variables, so resolve border color manually
  const isDark = settings.theme === 'dark';
  const borderColor = isDark ? '#1e293b' : '#ffffff';

  const ctx = document.getElementById('categoryChart').getContext('2d');

  if (categoryChart) categoryChart.destroy();

  if (labels.length === 0) {
    // Empty state for chart
    categoryChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['No Data'],
        datasets: [{ data: [1], backgroundColor: ['#e2e8f0'], borderWidth: 0 }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } }
      }
    });
    return;
  }

  categoryChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: borderColor,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'right',
          labels: { color: textColor, usePointStyle: true, padding: 12, font: { size: 12 } }
        }
      }
    }
  });
}

// ---------- Transactions Rendering ----------

function renderRecentTransactions() {
  const container = document.getElementById('recentTransactionsList');
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  if (recent.length === 0) {
    container.innerHTML = getEmptyStateHTML();
    return;
  }

  container.innerHTML = '<div class="txn-list">' + recent.map(txn => getTransactionHTML(txn)).join('') + '</div>';
}

function renderAllTransactions() {
  const container = document.getElementById('allTransactionsList');
  const filtered = getFilteredTransactions().sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filtered.length === 0) {
    container.innerHTML = getEmptyStateHTML();
    return;
  }

  container.innerHTML = '<div class="txn-list">' + filtered.map(txn => getTransactionHTML(txn)).join('') + '</div>';
}

function getTransactionHTML(txn) {
  const icon = CATEGORY_ICONS[txn.category] || '📋';
  const isIncome = txn.type === 'income';
  const sign = isIncome ? '+' : '-';
  const amountClass = isIncome ? 'income' : 'expense';

  return `
    <div class="txn-item">
      <div class="txn-icon ${amountClass}">${icon}</div>
      <div class="txn-details">
        <div class="txn-desc">${escapeHTML(txn.description)}</div>
        <div class="txn-meta">
          <span class="txn-category">${txn.category}</span>
          <span>${formatDisplayDate(txn.date)}</span>
        </div>
      </div>
      <span class="txn-amount ${amountClass}">${sign}${formatCurrency(txn.amount)}</span>
      <button class="txn-delete" onclick="deleteTransaction('${txn.id}')" title="Delete">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
          <line x1="10" y1="11" x2="10" y2="17"/>
          <line x1="14" y1="11" x2="14" y2="17"/>
        </svg>
      </button>
    </div>`;
}

function getEmptyStateHTML() {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">📭</div>
      <h3>No transactions yet</h3>
      <p>Add your first transaction to start tracking your finances.</p>
      <button class="btn btn-primary" onclick="openModal()">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Add Transaction
      </button>
    </div>`;
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ---------- Analytics ----------

function updateAnalytics() {
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);

  // Highest spending category
  const catTotals = {};
  expenses.forEach(t => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });
  const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
  document.getElementById('highestCategory').textContent = topCat ? `${topCat[0]} (${formatCurrency(topCat[1])})` : '-';

  // Largest expense
  const largest = expenses.sort((a, b) => b.amount - a.amount)[0];
  document.getElementById('largestExpense').textContent = largest ? `${largest.description} (${formatCurrency(largest.amount)})` : '-';

  // Average daily expense
  if (expenses.length > 0) {
    const dates = expenses.map(t => new Date(t.date));
    const minDate = new Date(Math.min(...dates));
    const maxDate = new Date(Math.max(...dates));
    const daysDiff = Math.max(1, Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) + 1);
    const avgDaily = totalExpense / daysDiff;
    document.getElementById('avgDailyExpense').textContent = formatCurrency(Math.round(avgDaily));
  } else {
    document.getElementById('avgDailyExpense').textContent = '-';
  }

  // Total transactions
  document.getElementById('totalTransactions').textContent = transactions.length;

  // Budget
  const budget = settings.budget;
  const spent = expenses
    .filter(t => {
      const d = new Date(t.date);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((s, t) => s + t.amount, 0);

  const remaining = Math.max(0, budget - spent);
  const percentage = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;

  document.getElementById('budgetAmount').textContent = formatCurrency(budget);
  document.getElementById('budgetSpent').textContent = formatCurrency(spent);
  document.getElementById('budgetRemaining').textContent = formatCurrency(remaining);
  document.getElementById('budgetProgressBar').style.width = percentage + '%';
  document.getElementById('budgetPercentage').textContent = percentage + '% of budget used';

  // Change progress bar color if over budget
  const bar = document.getElementById('budgetProgressBar');
  if (percentage >= 90) {
    bar.style.background = 'linear-gradient(90deg, var(--red), #dc2626)';
  } else if (percentage >= 70) {
    bar.style.background = 'linear-gradient(90deg, var(--orange), var(--red))';
  } else {
    bar.style.background = 'linear-gradient(90deg, var(--green), var(--primary))';
  }
}

// ---------- Settings ----------

function setupSettings() {
  document.getElementById('settingBudget').value = settings.budget;
  document.getElementById('settingCurrency').value = settings.currency;
  document.getElementById('budgetCurrencySymbol').textContent = formatCurrency('').charAt(0);

  document.getElementById('settingCurrency').addEventListener('change', (e) => {
    document.getElementById('budgetCurrencySymbol').textContent =
      { INR: '₹', USD: '$', EUR: '€' }[e.target.value] || '₹';
  });

  document.getElementById('saveSettingsBtn').addEventListener('click', saveSettingsHandler);
  document.getElementById('exportDataBtn').addEventListener('click', exportData);
  document.getElementById('clearDataBtn').addEventListener('click', clearData);
}

function saveSettingsHandler() {
  settings.currency = document.getElementById('settingCurrency').value;
  settings.budget = parseFloat(document.getElementById('settingBudget').value) || 20000;
  saveSettings();
  updateAll();
  showToast('Settings saved successfully', 'success');
}

function exportData() {
  const data = JSON.stringify({ transactions, settings }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'financeflow-data.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported successfully', 'success');
}

function clearData() {
  if (confirm('Are you sure you want to delete all transactions? This cannot be undone.')) {
    transactions = [];
    saveTransactions();
    updateAll();
    showToast('All data cleared', 'info');
  }
}

// ---------- Toast ----------

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ---------- Animations ----------

function animateSummaryCards() {
  // Animate summary card values on load
  animateValue('totalBalance', 0, getTotalBalance(), 1200);
  animateValue('totalIncome', 0, getTotalIncome(), 1200);
  animateValue('totalExpenses', 0, getTotalExpenses(), 1200);
  animateValue('savingsRate', 0, getSavingsRate(), 1200, true);
}

function getTotalBalance() {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return totalIncome - totalExpense;
}

function getTotalIncome() {
  return transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
}

function getTotalExpenses() {
  return transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
}

function getSavingsRate() {
  const totalIncome = getTotalIncome();
  const totalExpense = getTotalExpenses();
  return totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;
}

function animateValue(elementId, start, end, duration, isPercentage = false) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easedProgress = easeOutCubic(progress);
    const currentValue = start + (end - start) * easedProgress;
    
    if (isPercentage) {
      element.textContent = Math.round(currentValue) + '%';
    } else {
      element.textContent = formatCurrency(Math.round(currentValue));
    }
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
