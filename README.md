# Movie Catalog System

A full-stack movie catalog application built with React, Express.js, and MySQL.

## Features

- **Frontend**: React with Tailwind CSS for responsive UI
- **Backend**: Node.js/Express.js RESTful API
- **Database**: MySQL with movies table
- **CRUD Operations**: Create, Read, Update, Delete movies
- **Real-time Updates**: Dynamic UI updates
- **Input Validation**: Both frontend and backend validation
- **Error Handling**: Comprehensive error handling and user feedback

## Project Structure

```
ete2/
├── backend/                 # Express.js backend
│   ├── config/
│   │   └── database.js     # Database configuration
│   ├── .env               # Backend environment variables
│   ├── package.json       # Backend dependencies
│   └── server.js          # Main server file
├── src/                   # React frontend
│   ├── App.jsx           # Main application component
│   ├── App.css           # Application styles
│   ├── index.css         # Global styles with Tailwind
│   └── main.jsx          # React entry point
├── .env                  # Frontend environment variables
├── package.json          # Frontend dependencies
└── README.md            # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

### 1. Database Setup

1. Start your MySQL server
2. Create a database named `movies_db`:

```sql
CREATE DATABASE movies_db;
```

3. The application will automatically create the movies table when you start the backend server.

### 2. Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:
   - Open `backend/.env`
   - Update the database credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=movies_db
DB_PORT=3306
PORT=5000
```

4. Start the backend server:

```bash
npm run dev  # Development with nodemon
# or
npm start    # Production
```

The backend will run on http://localhost:5000

### 3. Frontend Setup

1. Navigate to the root directory:

```bash
cd ..
```

2. Install dependencies (if not already done):

```bash
npm install
```

3. Start the frontend development server:

```bash
npm run dev
```

The frontend will run on http://localhost:5173

## API Endpoints

- `GET /movies` - Retrieve all movies
- `POST /movies` - Add a new movie
- `PUT /movies/:id` - Update an existing movie
- `DELETE /movies/:id` - Delete a movie
- `GET /health` - Health check

### Movie Schema

```json
{
  "id": "integer (auto-increment)",
  "title": "string (required)",
  "director": "string (required)",
  "genre": "string (required)",
  "release_year": "integer (required)",
  "rating": "decimal (0-10, optional)",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

## Deployment

### For Render/Railway (Backend)

1. Create a new web service
2. Connect your repository
3. Set environment variables in the dashboard
4. Deploy command: `cd backend && npm install && npm start`

### For Vercel/Netlify (Frontend)

1. Build the frontend: `npm run build`
2. Deploy the `dist` folder
3. Set environment variable: `VITE_API_URL=your-backend-url`

### Environment Variables for Production

**Backend (.env):**

```env
DB_HOST=your-production-db-host
DB_USER=your-production-db-user
DB_PASSWORD=your-production-db-password
DB_NAME=movies_db
DB_PORT=3306
PORT=5000
NODE_ENV=production
```

**Frontend (.env):**

```env
VITE_API_URL=https://your-backend-url.com
```

## Technologies Used

- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js, MySQL2
- **Development**: Nodemon, ESLint
- **Deployment**: Compatible with Render, Railway, Vercel, Netlify

## Features Overview

- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: No page refresh needed for CRUD operations
- **Error Handling**: User-friendly error messages and validation
- **Loading States**: Visual feedback during API calls
- **Form Validation**: Both client and server-side validation
- **Clean UI**: Modern interface with Tailwind CSS

## Development Commands

**Backend:**

- `npm run dev` - Start with nodemon (development)
- `npm start` - Start normally (production)

**Frontend:**

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Troubleshooting

1. **Database Connection Issues**: Check MySQL credentials in `backend/.env`
2. **CORS Issues**: The backend includes CORS middleware for development
3. **Port Conflicts**: Change ports in environment files if needed
4. **Build Issues**: Ensure all dependencies are installed with `npm install`+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
