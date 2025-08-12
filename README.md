# Personal Finance Tracker

A comprehensive REST API for managing personal finances, built with Node.js, Express, and MongoDB. This application helps users track income and expenses, manage budgets, set financial goals, and generate detailed reports.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**: Secure JWT-based authentication with role-based access (admin/user)
- **Transaction Management**: Track income and expenses with categories, tags, and notes
- **Budget Management**: Set and monitor spending limits across different categories
- **Financial Goals**: Create and track progress towards financial objectives
- **Reporting & Analytics**: Generate detailed financial reports and insights
- **Notifications**: Stay informed about budget limits and goal progress
- **Admin Panel**: Administrative tools for user management and system oversight

### Advanced Features
- **Multi-currency Support**: Handle transactions in different currencies with exchange rates
- **Recurring Transactions**: Set up automatic recurring income/expenses
- **Transaction Tagging**: Organize transactions with custom tags for better categorization
- **Data Validation**: Comprehensive input validation and error handling
- **Security**: Password hashing, CORS protection, and Helmet security headers

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **Validation**: express-validator
- **Security**: Helmet, CORS
- **Testing**: Jest, Supertest, mongodb-memory-server
- **Logging**: Winston
- **Email**: Nodemailer
- **HTTP Client**: Axios

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd personal-finance-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory with the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/personal-finance-tracker
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=30d
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   ```

4. **Start the server**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:5000`

## 🧪 Testing

Run the test suite:
```bash
npm test
```

The project includes comprehensive tests for:
- User authentication
- Transaction management
- API endpoints validation

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Transactions
- `GET /api/transactions` - Get all transactions for user
- `POST /api/transactions` - Create new transaction
- `GET /api/transactions/:id` - Get specific transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Budgets
- `GET /api/budgets` - Get all budgets for user
- `POST /api/budgets` - Create new budget
- `GET /api/budgets/:id` - Get specific budget
- `PUT /api/budgets/:id` - Update budget
- `DELETE /api/budgets/:id` - Delete budget

### Goals
- `GET /api/goals` - Get all financial goals
- `POST /api/goals` - Create new goal
- `GET /api/goals/:id` - Get specific goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

### Reports
- `GET /api/reports/summary` - Get financial summary
- `GET /api/reports/transactions` - Get transaction reports
- `GET /api/reports/budgets` - Get budget reports

### Notifications
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications` - Create notification

### Admin (Admin only)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

## 🗄️ Database Schema

### User Model
- `username` (String, required, min 3 chars)
- `email` (String, required, unique, validated)
- `password` (String, required, min 6 chars, hashed)
- `role` (String, enum: ['admin', 'user'], default: 'user')
- `timestamps` (createdAt, updatedAt)

### Transaction Model
- `userId` (ObjectId, ref: User, required)
- `type` (String, enum: ['income', 'expense'], required)
- `category` (String, required)
- `amount` (Number, required, min 0)
- `currency` (String, default: 'USD')
- `exchangeRate` (Number, default: 1)
- `date` (Date, default: now)
- `tags` (Array of Strings)
- `note` (String)
- `recurring` (Boolean, default: false)
- `recurrencePattern` (String, enum: ['daily', 'weekly', 'monthly'])
- `timestamps` (createdAt, updatedAt)

### Budget Model
- `userId` (ObjectId, ref: User, required)
- `category` (String, required)
- `amount` (Number, required)
- `period` (String, enum: ['monthly', 'yearly'], required)
- `startDate` (Date, required)
- `endDate` (Date)

### Goal Model
- `userId` (ObjectId, ref: User, required)
- `title` (String, required)
- `targetAmount` (Number, required)
- `currentAmount` (Number, default: 0)
- `deadline` (Date)
- `status` (String, enum: ['active', 'completed', 'cancelled'])
- `timestamps` (createdAt, updatedAt)

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive validation using express-validator
- **CORS Protection**: Cross-origin resource sharing protection
- **Helmet Security**: Security headers for protection against common vulnerabilities
- **Role-based Access**: Different permissions for admin and regular users

## 📁 Project Structure

```
personal-finance-tracker/
├── config/
│   └── db.js                 # Database connection configuration
├── controllers/              # Route controllers
├── middlewares/              # Custom middleware functions
├── models/                   # Mongoose data models
│   ├── User.js
│   ├── Transaction.js
│   ├── Budget.js
│   ├── Goal.js
│   └── Report.js
├── routes/                   # API route definitions
│   ├── authRoutes.js
│   ├── transactionRoutes.js
│   ├── budgetRoutes.js
│   ├── goalRoutes.js
│   ├── reportRoutes.js
│   ├── notificationRoutes.js
│   └── adminRoutes.js
├── services/                 # Business logic services
├── tests/                    # Test files
│   ├── auth.test.js
│   ├── transaction.test.js
│   └── testSetup.js
├── server.js                 # Main application entry point
├── package.json
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

If you encounter any issues or have questions, please:
1. Check the existing issues in the repository
2. Create a new issue with detailed information about your problem
3. Include error messages, steps to reproduce, and your environment details

## 🔮 Future Enhancements

- [ ] Frontend web application
- [ ] Mobile app integration
- [ ] Advanced analytics and charts
- [ ] Export functionality (PDF, CSV)
- [ ] Integration with banking APIs
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Real-time notifications
- [ ] Data backup and restore
- [ ] Advanced reporting filters
