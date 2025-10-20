# Deploy to Render (Free Tier) + Supabase Database

Complete guide to deploy your Background Remover service for **$0/month**.

---

## 🎯 Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────┐
│  Figma Plugin   │────────>│  Render Web      │────────>│  Supabase   │
│   (ui.html)     │  HTTPS  │  Service (Free)  │  API    │  PostgreSQL │
└─────────────────┘         └──────────────────┘         └─────────────┘
                                     │
                                     ▼
                            ┌─────────────────┐
                            │  Stripe Webhook │
                            └─────────────────┘
```

---

## Part 1: Setup Supabase Database (5 minutes)

### Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Click **"Start your project"** → Sign up (free)
3. Click **"New Project"**
   - Name: `figma-bg-remover`
   - Database Password: (save this securely)
   - Region: Choose closest to you
   - Pricing Plan: **Free**
4. Click **"Create new project"** (takes 2 minutes)

### Step 2: Create License Keys Table

1. In Supabase dashboard, click **"SQL Editor"**
2. Click **"New query"**
3. Paste this SQL:

```sql
-- Create license_keys table
CREATE TABLE license_keys (
    key VARCHAR(19) PRIMARY KEY,
    credits INTEGER NOT NULL,
    email VARCHAR(255) NOT NULL,
    product_id VARCHAR(50) NOT NULL,
    product_name VARCHAR(100),
    type VARCHAR(20) DEFAULT 'onetime',
    subscription_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    used BOOLEAN DEFAULT FALSE,
    used_at TIMESTAMP,
    user_id VARCHAR(100)
);

-- Create index for faster lookups
CREATE INDEX idx_license_keys_email ON license_keys(email);
CREATE INDEX idx_license_keys_used ON license_keys(used);

-- Enable Row Level Security (RLS)
ALTER TABLE license_keys ENABLE ROW LEVEL SECURITY;

-- Create policy for service role (full access)
CREATE POLICY "Service role has full access"
    ON license_keys
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);
```

4. Click **"Run"** (should show "Success")

### Step 3: Get Supabase Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these values (you'll need them later):
   - **Project URL**: `https://xxxxx.supabase.co`
   - **Project API Key (service_role)**: `eyJhbGc...` (long string)

⚠️ **Important:** Use the `service_role` key, NOT the `anon` key (service_role bypasses RLS)

---

## Part 2: Deploy to Render (10 minutes)

### Step 1: Create Render Account

1. Go to https://render.com
2. Click **"Get Started"** → Sign up with GitHub (recommended)
3. Authorize Render to access your repositories

### Step 2: Connect GitHub Repository

**Option A: If you have a GitHub repo:**
1. Push your code to GitHub:
   ```bash
   cd /Users/skirk92/figmabgremover
   git add python_service/
   git commit -m "Add Render deployment config"
   git push origin main
   ```

**Option B: Create new GitHub repo:**
1. Go to https://github.com/new
2. Name: `figma-bg-remover`
3. Create repository
4. Push your code:
   ```bash
   cd /Users/skirk92/figmabgremover
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/figma-bg-remover.git
   git push -u origin main
   ```

### Step 3: Deploy to Render

1. In Render dashboard, click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure the service:

```
Name: figma-bg-remover
Region: Oregon (US West) or closest to you
Branch: main
Root Directory: python_service
Runtime: Docker
Instance Type: Free
```

4. Click **"Advanced"** and add environment variables:

```bash
# Core Service
ENABLE_REMBG=1
ENABLE_SAM=0
ENABLE_STRIPE=1
REMBG_MODEL=u2netp

# Stripe (get from dashboard.stripe.com)
STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
STRIPE_WEBHOOK_SECRET=whsec_YOUR_SECRET_HERE

# Email (Gmail app password)
EMAIL_ADDRESS=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password

# Supabase (from Step 3 above)
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJhbGc... (service_role key)
```

5. Click **"Create Web Service"**
6. Wait 5-10 minutes for build to complete

### Step 4: Get Your Render URL

Once deployed, Render gives you a URL like:
```
https://figma-bg-remover.onrender.com
```

Copy this URL - you'll need it for the webhook!

---

## Part 3: Update Python Service to Use Supabase

Add Supabase client to `requirements.txt`:

```bash
fastapi==0.110.0
uvicorn[standard]==0.29.0
rembg==2.0.57
python-multipart==0.0.9
opencv-python>=4.8.0
stripe>=10.0.0
supabase>=2.0.0
```

Update `main.py` to use Supabase for license storage (I can do this for you if needed).

---

## Part 4: Configure Stripe Webhook (5 minutes)

1. Go to https://dashboard.stripe.com/test/webhooks
2. Click **"Add endpoint"**
3. Enter endpoint URL:
   ```
   https://figma-bg-remover.onrender.com/webhook
   ```
4. Select events to listen for:
   - ✅ `checkout.session.completed`
   - ✅ `customer.subscription.created`
   - ✅ `invoice.payment_succeeded`
   - ✅ `customer.subscription.deleted`
5. Click **"Add endpoint"**
6. Copy the **Webhook signing secret** (starts with `whsec_`)
7. Go back to Render → Environment → Update `STRIPE_WEBHOOK_SECRET` with this value

---

## Part 5: Test the Service

### Test 1: Health Check

```bash
curl https://figma-bg-remover.onrender.com/
```

Expected response:
```json
{
  "service": "Figma Background Remover",
  "version": "2.0.0",
  "features": {
    "rembg": true,
    "sam": false,
    "stripe": true
  }
}
```

### Test 2: Payment Flow

1. Open a Stripe payment link from your plugin
2. Use test card: `4242 4242 4242 4242`
3. Complete purchase
4. Check your email for license key
5. Check Supabase dashboard → **Table Editor** → `license_keys` (should see new row)

### Test 3: License Validation

In Figma plugin:
1. Click "Buy Credits"
2. Enter the license key from email
3. Click "Activate"
4. Should see: "✅ 50 credits added!"

---

## 📊 Free Tier Limitations

**Render Free Tier:**
- ⚠️ Spins down after 15 minutes of inactivity
- ⚠️ First request after spin-down takes 30-60 seconds (cold start)
- ✅ 750 hours/month free compute (enough for testing)
- ✅ Automatic SSL certificate

**Supabase Free Tier:**
- ✅ 500MB database storage
- ✅ Unlimited API requests
- ✅ Up to 500MB database size
- ⚠️ Pauses after 7 days of inactivity

**Upgrade to Paid ($7/mo) for:**
- Always-on service (no cold starts)
- Better performance
- More memory (1GB vs 512MB)

---

## 🎯 Cost Comparison

| Scenario | Render Tier | Supabase Tier | Total Cost |
|----------|-------------|---------------|------------|
| **Testing** | Free | Free | **$0/month** |
| **Low traffic** | Starter ($7) | Free | **$7/month** |
| **Production** | Standard ($25) | Pro ($25) | **$50/month** |

---

## 🚀 Next Steps

1. ✅ Deploy to Render (done above)
2. ✅ Configure Stripe webhook (done above)
3. Update `ui.html` with production URL (change `localhost:38543` to your Render URL)
4. Update `manifest.json` → `networkAccess.allowedDomains` with Render domain
5. Test end-to-end flow
6. Switch Stripe to live mode for production

---

## 🐛 Troubleshooting

### Service won't start
- Check Render logs: Dashboard → Logs
- Verify all environment variables are set
- Check Docker build logs

### Cold starts too slow
- Upgrade to Render Starter ($7/mo) for always-on
- Or use Google Cloud Run (pay-per-use, faster cold starts)

### License keys not saving
- Verify `SUPABASE_URL` and `SUPABASE_KEY` are correct
- Check Supabase logs: Dashboard → Logs
- Verify service_role key is used (not anon key)

### Webhook not receiving events
- Verify webhook URL is correct in Stripe dashboard
- Check `STRIPE_WEBHOOK_SECRET` matches Stripe
- Review Render logs for webhook errors

---

## 💡 Pro Tips

1. **Monitor Usage:** Check Render dashboard to see if you're exceeding free tier
2. **Database Backups:** Enable daily backups in Supabase Pro ($25/mo)
3. **Faster Cold Starts:** Use a cron job to ping your service every 10 minutes (keeps it warm)
4. **Staging Environment:** Create a separate Render service for testing before production

---

**Total Setup Time:** ~20 minutes
**Monthly Cost:** $0 (free tier) or $7 (always-on)

Let me know if you want help updating the code to use Supabase!
