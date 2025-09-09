# Deployment Guide

## Quick Deployment Steps

### Option 1: Render (Recommended for beginners)

#### Backend Deployment:

1. Create account on [Render.com](https://render.com)
2. Create a new "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment Variables**:
     ```
     DB_HOST=your-mysql-host
     DB_USER=your-mysql-user
     DB_PASSWORD=your-mysql-password
     DB_NAME=movies_db
     DB_PORT=3306
     NODE_ENV=production
     ```
5. Add a MySQL database (Render PostgreSQL addon or external MySQL)

#### Frontend Deployment:

1. Create a new "Static Site" on Render
2. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variables**:
     ```
     VITE_API_URL=https://your-backend-url.onrender.com
     ```

### Option 2: Railway

#### Backend:

1. Create account on [Railway.app](https://railway.app)
2. Create new project
3. Add MySQL database service
4. Deploy from GitHub
5. Set environment variables from the MySQL service

#### Frontend:

1. Deploy to Vercel or Netlify
2. Set `VITE_API_URL` to your Railway backend URL

### Option 3: Heroku + Netlify

#### Backend (Heroku):

1. Create Heroku account
2. Install Heroku CLI
3. Run commands:
   ```bash
   cd backend
   heroku create your-app-name
   heroku addons:create cleardb:ignite  # MySQL addon
   heroku config:set NODE_ENV=production
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

#### Frontend (Netlify):

1. Build the project: `npm run build`
2. Drag and drop `dist` folder to Netlify
3. Set environment variable: `VITE_API_URL=https://your-app.herokuapp.com`

## Local Testing Before Deployment

1. **Update database credentials** in `backend/.env`
2. **Start MySQL server**
3. **Start backend**: `cd backend && npm run dev`
4. **Start frontend**: `npm run dev`
5. **Test all CRUD operations**
6. **Build for production**: `npm run build`

## Environment Variables Summary

### Backend (.env):

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=movies_db
DB_PORT=3306
PORT=5000
NODE_ENV=development
```

### Frontend (.env):

```env
VITE_API_URL=http://localhost:5000
```

### Production Frontend (.env.production):

```env
VITE_API_URL=https://your-backend-domain.com
```

## Troubleshooting Deployment

1. **CORS Issues**: The backend includes CORS middleware
2. **Database Connection**: Ensure all DB environment variables are correct
3. **Build Failures**: Check all dependencies are in package.json
4. **API Not Loading**: Verify VITE_API_URL is correct
5. **Port Issues**: Most platforms auto-assign ports (use process.env.PORT)

## Database Setup for Production

Most platforms provide managed databases. After deployment:

1. **Connect to your production database**
2. **Run the table creation** (happens automatically on first start)
3. **Optional**: Import sample data from `backend/sample_data.sql`

## Monitoring

- Backend health check: `GET /health`
- Check browser console for frontend errors
- Monitor platform logs for backend issues
