# 💰 Expense Tracker

A modern, full-stack expense tracking application built with React, FastAPI, and MongoDB. Track your expenses, visualize spending patterns, and manage your budget with beautiful charts and an intuitive interface.

![Expense Tracker](https://img.shields.io/badge/Status-Complete-success) ![React](https://img.shields.io/badge/React-18+-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-Latest-green) ![MongoDB](https://img.shields.io/badge/MongoDB-6+-green)

## ✨ Features

### 📊 **Dashboard & Analytics**
- **Real-time spending overview** with beautiful statistics cards
- **Interactive pie charts** showing spending by category
- **Bar charts** displaying top spending categories
- **Budget progress tracking** with visual progress bars
- **Daily budget recommendations** based on remaining budget

### 💳 **Expense Management**
- **Add expenses** with form validation
- **Categorize expenses** with emoji indicators
- **Search and filter** expenses by name or category
- **Sort expenses** by date, amount, or name
- **Animated expense list** with smooth transitions

### 🎨 **Modern UI/UX**
- **Responsive design** that works on all devices
- **Smooth animations** using Framer Motion
- **Beautiful components** with Tailwind CSS
- **Toast notifications** for user feedback
- **Loading states** and error handling
- **Custom scrollbars** and hover effects

### 🔧 **Technical Features**
- **Real-time data synchronization** with React Query
- **Form validation** with Zod schemas
- **TypeScript-like validation** for better DX
- **Optimistic updates** for better UX
- **Error boundaries** and graceful error handling

## 🏗️ Architecture

```
Expense-Tracker/
├── expense-frontend/          # React + Vite Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── ui/           # Base UI components
│   │   │   ├── Dashboard.jsx  # Analytics dashboard
│   │   │   ├── ExpenseForm.jsx # Add expense form
│   │   │   └── ExpenseList.jsx # Expense list with filters
│   │   ├── lib/              # Utilities and helpers
│   │   ├── services/         # API communication
│   │   └── App.jsx           # Main application
│   └── ...
├── expense-backend/           # FastAPI Backend
│   ├── main.py               # API endpoints and logic
│   ├── .env                  # Environment variables
│   └── requirements.txt      # Python dependencies
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- MongoDB (local or cloud)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Expense-Tracker
```

### 2. Backend Setup
```bash
cd expense-backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
echo "MONGO_URI=mongodb://localhost:27017" > .env
echo "DB_NAME=expense_tracker" >> .env
echo "BUDGET=2000" >> .env

# Start the backend server
uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup
```bash
cd ../expense-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

### 4. Open Your Browser
Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🛠️ Technology Stack

### Frontend
- **React 18+** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Recharts** - Beautiful charts
- **Lucide React** - Modern icons
- **React Hot Toast** - Elegant notifications

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **MongoDB** - NoSQL database
- **Uvicorn** - ASGI server

### DevTools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 🎯 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/expenses` | Add new expense |
| `GET` | `/expenses` | Get all expenses |
| `GET` | `/summary` | Get spending summary |

### Example API Usage

```javascript
// Add expense
POST /expenses
{
  "name": "Coffee at Starbucks",
  "amount": 5.95,
  "category": "Food"
}

// Get summary
GET /summary
{
  "total_spent": 150.25,
  "remaining_budget": 1849.75,
  "daily_budget": 61.66,
  "amount_by_category": {
    "Food": 75.50,
    "Transportation": 45.25,
    "Shopping": 29.50
  }
}
```

## 🎨 Supported Categories

- 🍽️ **Food** - Restaurants, groceries, coffee
- 🚗 **Transportation** - Uber, gas, parking
- 🛍️ **Shopping** - Clothes, electronics, misc
- 🎬 **Entertainment** - Movies, games, events
- 🏥 **Health** - Medical, gym, pharmacy
- 💡 **Utilities** - Bills, internet, phone
- 📚 **Education** - Books, courses, subscriptions
- ✈️ **Travel** - Flights, hotels, vacation
- 🏠 **Housing** - Rent, maintenance, furniture
- 📊 **Other** - Everything else

## 🔧 Configuration

### Environment Variables (Backend)
```env
MONGO_URI=mongodb://localhost:27017  # MongoDB connection string
DB_NAME=expense_tracker              # Database name
BUDGET=2000                         # Monthly budget in your currency
```

### Customization
- **Budget**: Update the `BUDGET` environment variable
- **Categories**: Modify `EXPENSE_CATEGORIES` in `/src/lib/validations.js`
- **Colors**: Update color schemes in `/src/components/Dashboard.jsx`
- **Styling**: Customize Tailwind config in `tailwind.config.js`

## 📱 Screenshots & Features

### Dashboard
- Real-time spending statistics
- Interactive charts and graphs
- Budget progress tracking
- Category breakdown

### Expense Management
- Quick expense entry form
- Searchable expense list
- Category filtering and sorting
- Animated interactions

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions
- Adaptive layouts

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the 'dist' folder
```

### Backend (Heroku/Railway)
```bash
# Make sure your requirements.txt includes:
# fastapi
# uvicorn[standard]
# pymongo
# python-dotenv

# Add a Procfile:
echo "web: uvicorn main:app --host 0.0.0.0 --port \$PORT" > Procfile
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)
- UI inspiration from modern fintech apps
- Built with ❤️ using modern web technologies

---

**Happy expense tracking! 💰✨**