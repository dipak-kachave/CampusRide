# CampusRide - Deployment Guide 🚀

CampusRide is ready for production deployment. You can host both the frontend (React + Vite + Tailwind) and the backend (Node + Express + MongoDB) together on **Render** (recommended for zero-CORS all-in-one hosting), or host the backend on **Render/Railway** and frontend on **Vercel**.

---

## 🌟 Method 1: All-in-One Deployment on Render.com (Recommended & Free)

This method deploys both the backend API and the frontend client in a single web service. Express serves the frontend build directly, eliminating any CORS issues.

### Step 1: Create a Free MongoDB Atlas Database
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up for a free account.
2. Create a free **M0 Shared Cluster**.
3. Under **Database Access**, create a database user (e.g., username `campusadmin`, create a strong password).
4. Under **Network Access**, click **Add IP Address** and choose **Allow Access from Anywhere** (`0.0.0.0/0`).
5. Click **Connect** → **Drivers** (Node.js) and copy your connection string:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/campusride?retryWrites=true&w=majority
   ```
   *(Replace `<username>` and `<password>` with your database user credentials).*

---

### Step 2: Deploy on Render.com
1. Go to [Render.com](https://render.com/) and sign in with your GitHub account.
2. Click **New +** → **Web Service**.
3. Select your repository: **`dipak-kachave/CampusRide`**.
4. Configure the settings:
   - **Name:** `campusride` (or any name you choose)
   - **Region:** Singapore / Oregon / Frankfurt (closest to your users)
   - **Branch:** `main`
   - **Root Directory:** *(leave blank)*
   - **Runtime:** `Node`
   - **Build Command:**
     ```bash
     npm run build:all
     ```
   - **Start Command:**
     ```bash
     npm start
     ```
5. Scroll down to **Environment Variables** and add:
   - `NODE_ENV` = `production`
   - `PORT` = `10000` *(Render sets this automatically, but you can set 10000 or leave default)*
   - `MONGODB_URI` = *(your MongoDB Atlas connection string from Step 1)*
   - `JWT_SECRET` = `campusride_rcpit_secret_key_2026_super_secure`
6. Click **Create Web Service**.
7. Render will automatically build the client, install dependencies, and launch your live application at `https://campusride-xxxx.onrender.com`.

---

## ⚡ Method 2: Frontend on Vercel + Backend on Render

If you prefer hosting the React frontend on Vercel:

### 1. Backend (Render):
- Set **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`.

### 2. Frontend (Vercel):
- Import your repository in [Vercel](https://vercel.com).
- Set **Root Directory:** `client`
- Vercel automatically detects Vite.
- In `client/vercel.json`, requests are already configured with client-side routing.
- If using separate domains, set your backend URL in `client/vite.config.js` or through environment proxy.

---

## 🔒 Default Admin Credentials
- **Email:** `dipakka974@gmail.com`
- **Password:** `Dipak@2007`
*(Admin can review pending student/staff ID cards, view flagged rides, and handle safety incident reports at `/admin`).*
