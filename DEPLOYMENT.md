# Deployment Guide

This guide provides step-by-step instructions for deploying the Lost & Found Item Management System on GitHub and Render.

## Prerequisites

- GitHub account
- Render account (free tier available)
- MongoDB Atlas account (for production database)
- Node.js and MongoDB installed locally for testing

## Step 1: GitHub Deployment

### 1.1 Create GitHub Repository
1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. Enter repository name: `lostfound-management-system`
4. Choose "Public" or "Private"
5. Click "Create repository"

### 1.2 Push Code to GitHub
```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - Complete Lost & Found Management System"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/lostfound-management-system.git

# Push to GitHub
git push -u origin main
```

## Step 2: MongoDB Atlas Setup

### 2.1 Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new project
4. Create a new cluster (free tier is sufficient)

### 2.2 Configure Database
1. Click "Collections" → "Add My Own Data"
2. Database name: `lostfound`
3. Collection name: `items` (will be created automatically)

### 2.3 Get Connection String
1. Click "Connect" → "Connect your application"
2. Copy the connection string
3. Replace `<password>` with your database password
4. Save this string for Render configuration

## Step 3: Backend Deployment on Render

### 3.1 Create Backend Web Service
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `lostfound-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

### 3.2 Environment Variables for Backend
Add the following environment variables:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lostfound?retryWrites=true&w=majority
JWT_SECRET=your_super_secure_jwt_secret_key_for_production
NODE_ENV=production
```

### 3.3 Deploy Backend
1. Click "Create Web Service"
2. Wait for deployment to complete
3. Note the backend URL (e.g., `https://lostfound-backend.onrender.com`)

## Step 4: Frontend Deployment on Render

### 4.1 Create Frontend Web Service
1. Click "New" → "Web Service"
2. Connect the same GitHub repository
3. Configure the service:
   - **Name**: `lostfound-frontend`
   - **Root Directory**: `frontend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npx serve -s build -l 3000`
   - **Instance Type**: `Free`

### 4.2 Environment Variables for Frontend
```
REACT_APP_API_URL=https://lostfound-backend.onrender.com
```

### 4.3 Deploy Frontend
1. Click "Create Web Service"
2. Wait for deployment to complete
3. Note the frontend URL

## Step 5: Final Configuration

### 5.1 Update Frontend API URL
In the frontend code, ensure the API calls use the correct backend URL:
- Update the proxy configuration in `frontend/package.json`
- Or use `REACT_APP_API_URL` environment variable

### 5.2 Test the Application
1. Visit your frontend URL
2. Test user registration and login
3. Test adding, viewing, and managing items
4. Verify all functionality works as expected

## Step 6: Custom Domain (Optional)

### 6.1 Configure Custom Domain
1. In Render dashboard, go to your web service
2. Click "Custom Domains"
3. Add your custom domain
4. Update DNS records as instructed by Render

## Step 7: Monitoring and Maintenance

### 7.1 Monitor Application
- Check Render logs for any errors
- Monitor MongoDB Atlas usage
- Set up alerts for critical issues

### 7.2 Regular Updates
- Update dependencies regularly
- Backup database periodically
- Monitor security vulnerabilities

## Troubleshooting

### Common Issues and Solutions

#### 1. Backend Deployment Fails
- Check environment variables
- Verify MongoDB connection string
- Review build logs in Render

#### 2. Frontend Cannot Connect to Backend
- Verify CORS configuration
- Check API URL in frontend
- Ensure backend is running

#### 3. Database Connection Issues
- Verify MongoDB Atlas whitelist
- Check connection string format
- Ensure database user has proper permissions

#### 4. Authentication Issues
- Verify JWT secret is set
- Check token expiration
- Ensure proper header format

## Deployment Links Template

Once deployed, add your links here:

- **GitHub Repository**: `https://github.com/YOUR_USERNAME/lostfound-management-system`
- **Backend URL**: `https://your-backend-name.onrender.com`
- **Frontend URL**: `https://your-frontend-name.onrender.com`
- **MongoDB Atlas**: `https://cloud.mongodb.com`

## Security Considerations

1. **Environment Variables**: Never commit sensitive data to Git
2. **JWT Secret**: Use a strong, unique secret key
3. **Database Security**: Use MongoDB Atlas security features
4. **HTTPS**: Render automatically provides SSL certificates
5. **Input Validation**: Ensure all inputs are validated and sanitized

## Performance Optimization

1. **Database Indexing**: Add indexes for frequently queried fields
2. **Caching**: Implement caching for static data
3. **Image Optimization**: Compress images if added later
4. **Bundle Size**: Optimize frontend bundle size

## Backup Strategy

1. **Database**: Enable MongoDB Atlas automatic backups
2. **Code**: GitHub provides version control
3. **Configuration**: Document all environment variables

This deployment guide ensures your Lost & Found Management System is production-ready and accessible to users.
