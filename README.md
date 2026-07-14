# RECIPE SHARING PLATFORM

A full-stack web application that allows users to share, browse, and manage recipes securely.

---

## TECHNOLOGIES USED

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- JWT (Authentication)

---

## FEATURES

- User Registration and Login
- Add, Edit, Delete, and View Recipes
- "My Dishes" feature for managing personal recipes
- Search recipes by name
- Pagination for efficient browsing
- JWT-based authentication and protected routes

---

## PROJECT STRUCTURE

```
RecipeSharingApp/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── vite.config.js
```

---

## HOW TO RUN

### 1. Clone the repository

```bash
git clone <repository-url>
cd RecipeSharingApp
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment

Create a `.env` file inside the `backend` folder.

```env
PORT=3000
MONGO_DB_USERNAME=your_username
MONGO_DB_PASSWORD=your_password
MONGO_DB_ENDPOINT=your_mongodb_endpoint
DATABASE_NAME=recipeDB
JWT_SECRET=your_jwt_secret
JWT_EXPIRY=3d
```

### 4. Start Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 6. Configure Frontend Environment

Create a `.env` file inside the `frontend` folder.

```env
VITE_BACKEND_URL=http://localhost:3000
```

### 7. Start Frontend

```bash
npm run dev
```

---

## NOTES

- Install dependencies using `npm install` in both frontend and backend directories.
- MongoDB Atlas is used as the database.
- The application runs on **http://localhost:5173** (frontend) and **http://localhost:3000** (backend).