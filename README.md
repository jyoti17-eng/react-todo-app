# Todo List Application

A full-stack Todo List application built with React.js, Node.js, Express, and MongoDB. This project implements JWT-based authentication and provides a modern, user-friendly interface for managing tasks with due dates and priority levels.

## 🚀 Features

### ✅ Completed Features (Assignment Requirements)

**Task 1: Project Setup**
- ✅ Node.js + Express backend with MongoDB using Mongoose
- ✅ JWT-based login and registration routes
- ✅ React frontend connected with backend via Axios
- ✅ Login, Register, and Dashboard pages
- ✅ CORS and environment-based configuration

**Task 2: UI & Experience**
- ✅ **ToDo CRUD UI**: Complete task creation form with Title, Description, Due Date, and Priority fields
- ✅ **Visual Grouping**: Tasks organized by:
  - 🎯 **Today's Focus**: Tasks due on the current day
  - 📅 **Upcoming**: Tasks due after today (chronological order)
  - ✅ **Completed**: Tasks marked as done
- ✅ **Count Badges**: Dynamic count display (Today (3) | Upcoming (5) | Completed (12))
- ✅ **Visual Cues**: Section headers, tabs, and priority indicators
- ✅ **Edit and Delete**: Full CRUD operations for each task
- ✅ **Inline Editing**: Smooth editing experience

## 🛠️ Tech Stack

- **Frontend**: React.js, Axios, React Router
- **Backend**: Node.js, Express.js, JWT Authentication
- **Database**: MongoDB with Mongoose
- **Styling**: Custom CSS with modern design

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

1. **Node.js** (v14 or higher)
2. **MongoDB** (local installation or MongoDB Atlas)
3. **Git** (for version control)

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd react-todo-app
```

### 2. Install Dependencies

**Frontend Dependencies:**
```bash
npm install
```

**Backend Dependencies:**
```bash
cd backend
npm install
cd ..
```

### 3. Database Setup

**Option A: Local MongoDB**
1. Install MongoDB locally
2. Start MongoDB service
3. The app will connect to `mongodb://localhost:27017/todoapp`

**Option B: MongoDB Atlas (Cloud)**
1. Create a MongoDB Atlas account
2. Create a cluster and get connection string
3. Update `backend/config.js` with your connection string

### 4. Environment Configuration

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todoapp
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
NODE_ENV=development
```

### 5. Run the Application

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
npm start
```
The frontend will run on `http://localhost:3000`

## 📱 Usage

1. **Register**: Create a new account with name, email, and password
2. **Login**: Sign in with your credentials
3. **Dashboard**: Access your personalized todo dashboard
4. **Create Tasks**: Add new tasks with title, description, due date, and priority
5. **Organize**: Use the tabbed interface to view:
   - Today's Focus (tasks due today)
   - Upcoming (future tasks)
   - Completed (finished tasks)
6. **Manage**: Edit, delete, or mark tasks as complete

## 🎨 UI Features

- **Priority Indicators**: Color-coded priority badges (High: Red, Medium: Yellow, Low: Green)
- **Due Date Tracking**: Visual indicators for overdue tasks
- **Responsive Design**: Works on desktop and mobile devices
- **Modern Interface**: Clean, intuitive design with smooth animations
- **Real-time Updates**: Instant feedback for all operations

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Todos
- `GET /api/todos` - Get all user todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `DELETE /api/todos/completed/clear` - Clear completed todos

## 📁 Project Structure

```
react-todo-app/
├── backend/
│   ├── config.js
│   ├── server.js
│   ├── models/
│   │   ├── User.js
│   │   └── Todo.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── todos.js
│   ├── middleware/
│   │   └── auth.js
│   └── package.json
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── TodoForm.js
│   │   ├── TodoItem.js
│   │   ├── TodoList.js
│   │   └── ProtectedRoute.js
│   ├── contexts/
│   │   ├── AuthContext.js
│   │   └── TodoContext.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🐛 Troubleshooting

### Common Issues:

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in config.js
   - Verify network access for Atlas

2. **Port Already in Use**
   - Change PORT in backend/config.js
   - Kill existing processes on ports 3000/5000

3. **CORS Issues**
   - Backend CORS is configured for localhost:3000
   - Update CORS settings for production

4. **JWT Token Issues**
   - Clear browser localStorage
   - Check JWT_SECRET in environment

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
npm run build
# Deploy the build folder
```

### Backend (Heroku/Railway)
```bash
# Set environment variables
# Deploy backend folder
```

## 📝 Assignment Compliance

This project fully meets all requirements from the Todo List Project Assignment:

✅ **Task 1: Project Setup**
- Node.js + Express backend with MongoDB
- JWT authentication
- React frontend with Axios integration
- CORS and environment configuration

✅ **Task 2: UI & Experience**
- Complete CRUD interface with all required fields
- Visual grouping (Today, Upcoming, Completed)
- Count badges and section headers
- Modern, user-friendly design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created as part of a Todo List Project Assignment demonstrating full-stack development skills.

---

**Ready to get started?** Follow the setup instructions above and run your Todo List application! 🎉