# Free Full-Stack Deployment Guide (Vercel + Render + Free MySQL)

This project is split into three parts:
1. **MySQL Database** — Free tier on **TiDB Cloud Serverless** or **Aiven for MySQL**
2. **Laravel Backend (`nard-candle-backend`)** — Free Docker Web Service on **Render**
3. **React Frontend (`nard-candles-frontend`)** — Free Static Hosting on **Vercel**

---

## Step 1: Create a Free MySQL Database
Choose either **TiDB Cloud** (Starter/Serverless) or **Aiven** (Free MySQL):
- Create a database named `nard_candles` (or use the default database name).
- Note the connection details:
  - `DB_HOST`
  - `DB_PORT` (`4000` on TiDB Cloud, or the Aiven port)
  - `DB_DATABASE`
  - `DB_USERNAME`
  - `DB_PASSWORD`
- **SSL Certificate:**
  - On **TiDB Cloud**: keep `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt`.
  - On **Aiven**: copy your Aiven `ca.pem` contents into `MYSQL_ATTR_SSL_CA_PEM` in Render (and unset `MYSQL_ATTR_SSL_CA` — the startup script writes it automatically).

---

## Step 2: Deploy the Laravel Backend on Render (Free)
1. Push this repository to GitHub (`https://github.com/yabumac/Nard-Candles.git`).
2. In **Render**, click **New + -> Web Service** (or **Blueprint** using `render.yaml`), connect your `Nard-Candles` repo, and configure:
   - **Root Directory:** `nard-candle-backend`
   - **Environment / Runtime:** `Docker`
   - **Instance Type:** `Free`
3. Set the required **Environment Variables**:
   - `APP_ENV=production`
   - `APP_DEBUG=false`
   - `APP_KEY=` *(generate one locally with `php artisan key:generate --show`, e.g. `base64:...`)*
   - `APP_URL=https://<your-render-service>.onrender.com`
   - `FRONTEND_URL=https://<your-vercel-app>.vercel.app`
   - `LOG_CHANNEL=stderr`
   - `DB_CONNECTION=mysql`
   - `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
   - `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/ca-certificates.crt` (or `MYSQL_ATTR_SSL_CA_PEM` for Aiven)
   - `CHAPA_SECRET_KEY=` *(your Chapa secret/test key)*
4. Deploy. On startup, `docker/start.sh` automatically runs `php artisan migrate --force` and `php artisan db:seed --force`.
5. Verify `https://<your-render-service>.onrender.com/api/test` returns `{"status":"API is working"}`.

> **Note:** Render's free tier spins down after 15 minutes of inactivity, so the first request after sleep takes ~30–50s to wake up. Also, newly uploaded admin images in `storage/` reset on container restarts (seeded catalog/hero images in `public/images/` are baked into the image and remain persistent).

---

## Step 3: Deploy the React Frontend on Vercel (Free)
1. In **Vercel**, click **Add New... -> Project** and import `Nard-Candles`.
2. Set **Root Directory** to `nard-candles-frontend` (Vite preset is auto-detected; `vercel.json` handles React Router SPA refreshes).
3. Add **Environment Variable**:
   - `VITE_API_URL=https://<your-render-service>.onrender.com`
4. Click **Deploy**.
5. Once Vercel gives you the live URL, ensure `FRONTEND_URL` in Render matches your Vercel domain (note: `*.vercel.app` origins are already allowed in `config/cors.php`).
