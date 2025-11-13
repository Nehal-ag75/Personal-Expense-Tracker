# 💰 Personal Expense Tracker

A beautiful, modern expense tracking web application built with React.js and Tailwind CSS. Track your expenses, view category-wise summaries, and manage your finances with ease.

## ✨ Features

- ➕ **Add Expenses**: Record expenses with amount, category, date, and optional notes
- 📊 **Category-wise Summary**: Visual pie chart showing expense breakdown by category
- ✏️ **Edit & Delete**: Update or remove expense entries with smooth animations
- 💾 **LocalStorage Persistence**: All data is saved locally in your browser
- 🌙 **Dark/Light Mode**: Toggle between themes with a beautiful UI
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean design with pastel colors, rounded corners, and smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization
- **Framer Motion** - Animation library
- **LocalStorage** - Client-side data persistence

## 📁 Project Structure

```
personal-expense-tracker/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with theme toggle
│   │   ├── ExpenseForm.jsx     # Form for adding/editing expenses
│   │   ├── ExpenseList.jsx     # List/table of all expenses
│   │   └── ExpenseChart.jsx    # Pie chart for category summary
│   ├── pages/
│   │   └── Dashboard.jsx       # Main dashboard page
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/light mode context
│   ├── utils/
│   │   └── localStorage.js     # LocalStorage helper functions
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Features in Detail

### Expense Management
- Add new expenses with validation
- Edit existing expenses inline
- Delete expenses with confirmation
- View all expenses in a responsive table (desktop) or card list (mobile)

### Data Visualization
- Interactive pie chart showing category-wise expense distribution
- Total expenses display
- Category breakdown list with color coding

### Theme Support
- Light and dark mode toggle
- Theme preference saved in LocalStorage
- Smooth transitions between themes

### Responsive Design
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface on mobile devices

## 📝 Usage

1. **Adding an Expense**:
   - Fill in the amount, category, date, and optional note
   - Click "Add Expense"

2. **Editing an Expense**:
   - Click the edit button (✏️) on any expense
   - Modify the fields and click "Update Expense"

3. **Deleting an Expense**:
   - Click the delete button (🗑️) on any expense
   - Confirm the deletion

4. **Viewing Summary**:
   - The pie chart automatically updates with your expense data
   - View category-wise breakdown below the chart

5. **Toggle Theme**:
   - Click the sun/moon icon in the navbar to switch themes

## 🎯 Future Enhancements

- Export expenses to CSV/PDF
- Filter expenses by date range or category
- Budget tracking and alerts
- Multiple currency support
- Recurring expenses
- Expense search functionality

## 📄 License

This project is open source and available under the MIT License.

---

Made with ❤️ using React and Tailwind CSS

