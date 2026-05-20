# Deployment Guide - Expense Tracker Lite

This guide covers deploying the Expense Tracker Lite app to production using:
- **Backend (Flask)**: Railway or Render
- **Frontend (React)**: Vercel

---

## Prerequisites

- GitHub account (for version control & deployment)
- Railway or Render account (for backend)
- Vercel account (for frontend)
- Your project pushed to GitHub

---

## Part 1: Deploy Backend to Railway

Railway is the easiest and most reliable option for Flask APIs.

### Step 1: Setup on Railway

1. Go to [railway.app](https://railway.app) and sign up
2. Click **Create New Project**
3. Select **Deploy from GitHub**
4. Authorize Railway to access your GitHub
5. Select your `Expensenes-tracker` repository
6. Railway will auto-detect it's a Python project

### Step 2: Configure Environment Variables

1. In Railway dashboard, go to your project
2. Click **Variables**
3. Add these environment variables:
   - `DATABASE_URL`: `sqlite:///expenses.db` (or PostgreSQL for production)
   - `SECRET_KEY`: Generate a secure random key (use `python -c "import secrets; print(secrets.token_hex(32))"`)
   - `FLASK_ENV`: `production`
   - `FLASK_DEBUG`: `False`

### Step 3: Deploy

1. Railway auto-deploys when you push to GitHub
2. You'll get a public URL like `https://expensenes-tracker.up.railway.app`
3. Copy this URL for frontend configuration

### Optional: Use PostgreSQL Instead of SQLite

For production, PostgreSQL is recommended:

1. In Railway, add a **PostgreSQL** plugin
2. Railway auto-populates `DATABASE_URL`
3. Update your backend code to use it (Flask handles it automatically)

---

## Part 2: Deploy Frontend to Vercel

Vercel is perfect for React apps with automatic deployments.

### Step 1: Setup on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up
2. Click **Add New** → **Project**
3. Select **Import Git Repository**
4. Paste your GitHub repo URL and click **Import**

### Step 2: Configure Build Settings

1. **Root Directory**: Set to `frontend`
2. **Build Command**: `npm run build`
3. **Output Directory**: `build`
4. **Environment Variables**:
   - `REACT_APP_API_URL`: `https://your-railway-backend-url.up.railway.app/api`
   - Replace with your actual Railway backend URL

### Step 3: Deploy

1. Click **Deploy**
2. Vercel builds and deploys automatically
3. You'll get a URL like `https://expensenes-tracker.vercel.app`

---

## Backend Deployment to Render (Alternative)

If you prefer Render instead of Railway:

### Step 1: Create Render Service

1. Go to [render.com](https://render.com) and sign up
2. Click **New +** → **Web Service**
3. Select **Connect a repository**
4. Authorize and select your repository

### Step 2: Configure

1. **Name**: `expensenes-tracker-api`
2. **Environment**: `Python 3`
3. **Build Command**: `pip install -r requirements.txt`
4. **Start Command**: `gunicorn app:app`
5. **Instance Type**: Select appropriate tier

### Step 3: Environment Variables

Add in Render dashboard:
- `DATABASE_URL`: Connection string
- `SECRET_KEY`: Secure random key
- `FLASK_ENV`: `production`

---

## Verification Checklist

After deployment, verify everything works:

### Backend Tests

```bash
# Test health endpoint
curl https://your-backend-url.up.railway.app/health

# Expected response: {"status":"ok"}
```

### Frontend Tests

1. Visit your Vercel URL
2. Try adding an expense
3. Verify filters work
4. Check charts display correctly
5. Test export to CSV

### Common Issues

**CORS Errors**
- Backend CORS configuration needs frontend URL
- Update `frontend_urls` in `app.py`:
  ```python
  CORS(app, resources={
    r"/api/*": {
      "origins": ["https://your-vercel-domain.vercel.app"]
    }
  })
  ```

**API Connection Issues**
- Verify `REACT_APP_API_URL` environment variable is set correctly
- Check backend is running: visit health endpoint
- Ensure CORS headers are present in backend responses

**Database Errors**
- For PostgreSQL: Verify connection string format
- For SQLite: Ensure write permissions to directory
- Check Railway/Render logs for detailed errors

---

## Optional: Custom Domain

### Vercel Custom Domain
1. Go to **Settings** → **Domains**
2. Add your domain (e.g., `expensetracker.com`)
3. Update DNS records as instructed

### Railway Custom Domain
1. In project settings → **Domains**
2. Add custom domain
3. Update DNS CNAME records

---

## Monitoring & Logs

### Railway Logs
- Dashboard → Project → **Logs** tab
- Real-time app output and errors

### Vercel Logs
- Dashboard → Project → **Deployments** → **Logs**
- Build and runtime logs

### Database Monitoring
- Railway: **Plugins** → **Postgres** → View logs
- Check storage usage and connections

---

## Updating After Deployment

1. Make changes locally
2. Push to GitHub
3. Railway: Auto-deploys on push
4. Vercel: Auto-deploys on push
5. Changes live in minutes

---

## Performance Tips

1. **Enable CDN**: Vercel does this automatically
2. **Compress images**: Use optimization tools
3. **API caching**: Add cache headers to Flask responses
4. **Database indexing**: Optimize queries for large datasets
5. **Bundle optimization**: React builds are optimized by default

---

## Security Best Practices

1. ✅ Never commit `.env` files
2. ✅ Use strong `SECRET_KEY` (min 32 characters)
3. ✅ Set `FLASK_DEBUG=False` in production
4. ✅ Use HTTPS only (automatic with Railway/Vercel)
5. ✅ Validate all user inputs
6. ✅ Keep dependencies updated: `pip list --outdated`
7. ✅ Enable authentication if needed

---

## Scaling Tips

As your app grows:

1. **Database**: Migrate to PostgreSQL for better performance
2. **Caching**: Add Redis for session/data caching
3. **API Rate Limiting**: Prevent abuse
4. **Frontend Optimization**: Lazy load routes and components
5. **Monitoring**: Setup alerts for errors and downtime

---

## Support

For issues:
- Railway: [docs.railway.app](https://docs.railway.app)
- Vercel: [vercel.com/docs](https://vercel.com/docs)
- Check app logs for detailed error messages

---

**Your app is now production-ready! 🚀**
