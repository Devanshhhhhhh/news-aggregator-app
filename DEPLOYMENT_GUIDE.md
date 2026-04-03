# News Aggregator - Deployment Guide

## Fix Summary

Your project had these issues:
1. ✅ **Hardcoded localhost URL** - Frontend was using `http://localhost:9000` which doesn't work on Vercel
2. ✅ **Missing environment variables** - No VITE_API_URL configured for dynamic backend URL
3. ✅ **CORS not configured for production** - Backend didn't allow requests from Vercel domain
4. ✅ **GNews API key limit** - Frontend couldn't call backend properly

## For Local Development

Everything is already set up for local development:

```bash
# Terminal 1 - Start Backend
cd backend
npm install
npm run dev
# Runs on http://localhost:9000

# Terminal 2 - Start Frontend  
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

The frontend will automatically use `http://localhost:9000/api/news` from the `.env` file.

## For Vercel Deployment (Both Frontend and Backend)

### Option 1: Deploy Backend to Render/Railway/Vercel, Frontend to Vercel

**Step 1: Deploy Backend First**
1. Go to [https://render.com](https://render.com) or [https://railway.app](https://railway.app)
2. Create a new Web Service and connect your GitHub repo
3. Set the Start Command: `npm run start` 
4. Set Build Command: `cd backend && npm install`
5. Add Environment Variables:
   - `PORT`: 10000 (or whatever the service provides)
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `GNEWS_API_KEY`: Your GNews API key (from backend/.env)
   - `JWT_SECRET`: Any secret string
   - `FRONTEND_URL`: Your Vercel frontend URL (add this after deploying frontend)

6. After deploying, copy the backend URL (e.g., `https://your-backend.render.com`)

**Step 2: Deploy Frontend to Vercel**
1. Go to [https://vercel.com](https://vercel.com) and connect your GitHub repo
2. Select the `frontend` folder as the root of the project
3. Add Environment Variables:
   - `VITE_API_URL`: Your backend URL from Step 1 (e.g., `https://your-backend.render.com`)

4. Deploy!

**Step 3: Update Backend FRONTEND_URL**
1. Go back to your backend hosting (Render/Railway)
2. Update the `FRONTEND_URL` environment variable with your new Vercel URL
3. Redeploy backend

### Option 2: Monorepo Deployment on Vercel (Recommended for simplicity)

**For Vercel, if you want to deploy both frontend and backend:**
1. Create a `api/news.js` file in the root or use Vercel's serverless functions
2. Or deploy backend separately and configure VITE_API_URL on Vercel

## Environment Variables Setup

### Frontend (.env / Vercel)
```
VITE_API_URL=https://your-backend-url.com
```

### Backend (.env / Hosting Platform)
```
PORT=10000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/mindfeed
GNEWS_API_KEY=your_key_here
JWT_SECRET=your_secret_here
FRONTEND_URL=https://your-frontend.vercel.app
NODE_ENV=production
```

## Troubleshooting

### Still getting 404 on Vercel?
- Check that `VITE_API_URL` is set correctly in Vercel environment variables
- The backend should be deployed and running first
- Check the browser console for the actual request URL

### News not showing?
- Verify GNews API key is valid and has quota remaining
- Check browser console for fetch errors
- Verify CORS is configured (already done in updated backend)

### Still hitting the 5/100 limit?
- The issue was that the frontend couldn't reach the backend
- Now that we've fixed the API URL issue, requests should go through
- If you're hitting the limit, you may need a higher tier GNews API key

## Quick Checklist Before Deploying

- [ ] Backend deployed (with MongoDB connection string) 
- [ ] Backend GNEWS_API_KEY set
- [ ] Frontend VITE_API_URL points to backend domain
- [ ] Backend FRONTEND_URL points to Vercel domain
- [ ] Test locally first: `npm run dev` in both directories
